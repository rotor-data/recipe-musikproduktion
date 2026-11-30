const fs = require("fs")
const path = require("path")
const sharp = require("sharp")

// Partner logos arrive as whatever the editor can find: a white mark on a
// black rectangle, dark artwork drawn for a white page, a tidy transparent
// PNG. On this dark banner the first two disappear, and asking the editor to
// judge which is which does not work — measuring the same banner by eye, we
// called a bright pink logo dark and missed a pure black one entirely.
//
// So the build measures each file instead and says what it needs. The CMS
// keeps a per-logo override for the cases the measurement gets wrong.
const STATIC_DIR = path.join(process.cwd(), "static")

// Below this average brightness, artwork is too dark to read against the
// banner. Measured across the current set, it separates BBC (0), Eurobank
// (30), FOX (51), Universal (67) and ESPN (72) from Microsoft (133),
// TV4 (116), Viaplay (140) and SVT (255).
const DARK_ARTWORK = 90

// A pixel this dark counts as black when looking at the border.
const NEAR_BLACK = 26

const luminance = (r, g, b) => r * 0.299 + g * 0.587 + b * 0.114

// A logo sitting on a black rectangle has an opaque, near-black border all
// the way round. A logo that simply reaches its own edges, like TLC's red
// panels, does not — which is why the border is read rather than how much
// of the image is opaque.
const hasBlackBox = (data, width, height) => {
  let checked = 0
  let black = 0

  const look = (x, y) => {
    const i = (y * width + x) * 4
    if (data[i + 3] < 128) return
    checked += 1
    if (luminance(data[i], data[i + 1], data[i + 2]) <= NEAR_BLACK) black += 1
  }

  for (let x = 0; x < width; x += 1) {
    look(x, 0)
    look(x, height - 1)
  }
  for (let y = 0; y < height; y += 1) {
    look(0, y)
    look(width - 1, y)
  }

  // Nearly the whole border has to be opaque black; a transparent-edged logo
  // leaves most of these unchecked and cannot reach the threshold.
  const border = width * 2 + height * 2
  return checked > border * 0.9 && black > checked * 0.95
}

const measure = async filePath => {
  const { data, info } = await sharp(filePath)
    .resize(64, 64, { fit: "inside" })
    .raw()
    .ensureAlpha()
    .toBuffer({ resolveWithObject: true })

  let sum = 0
  let seen = 0
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] > 128) {
      sum += luminance(data[i], data[i + 1], data[i + 2])
      seen += 1
    }
  }

  const blackBox = hasBlackBox(data, info.width, info.height)

  return {
    // Screening a black rectangle away already reveals the mark, so a logo
    // in that state is not also flattened to white.
    autoScreen: blackBox,
    autoLighten: !blackBox && seen > 0 && sum / seen < DARK_ARTWORK,
  }
}

const logoLists = (value, found = []) => {
  if (Array.isArray(value)) {
    value.forEach(item => logoLists(item, found))
    return found
  }
  if (value && typeof value === "object") {
    Object.keys(value).forEach(key => {
      if (key === "logos" && Array.isArray(value[key])) found.push(value[key])
      logoLists(value[key], found)
    })
  }
  return found
}

exports.onCreateNode = async ({ node, reporter }) => {
  if (node.internal?.type !== "MarkdownRemark") return
  if (!node.frontmatter) return

  const lists = logoLists(node.frontmatter)
  if (!lists.length) return

  for (const list of lists) {
    for (const logo of list) {
      const image = logo && logo.image
      if (typeof image !== "string" || !path.isAbsolute(image)) continue

      const onDisk = path.join(STATIC_DIR, image)
      try {
        const { autoLighten, autoScreen } = await measure(onDisk)
        logo.autoLighten = autoLighten
        logo.autoScreen = autoScreen
      } catch (error) {
        // An unreadable logo is the missing-image plugin's problem, not
        // this one's; leaving the flags off renders it untouched.
        logo.autoLighten = false
        logo.autoScreen = false
        reporter.warn(`Could not measure the logo ${image}: ${error.message}`)
      }
    }
  }
}
