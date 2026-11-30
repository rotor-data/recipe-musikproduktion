import React from "react"
import PropTypes from "prop-types"

// The build measures each logo and says whether it needs flattening to
// white or its black rectangle screened away. The editor can overrule that
// per logo when the measurement gets it wrong.
const treatmentOf = item => {
  const mode = item?.lightenMode || "auto"
  if (mode === "never") return ""
  if (mode === "always") return " rec-logo-banner__image--lighten"
  if (item?.autoScreen) return " rec-logo-banner__image--screen"
  if (item?.autoLighten) return " rec-logo-banner__image--lighten"
  return ""
}

const LogosSection = ({ section = {} }) => {
  const cmsLogos = (section.logos || [])
    .map((item, index) => ({
      id: item?.alt || `cms-logo-${index}`,
      // the CMS preview hands us a blob URL string, the build a File node
      image:
        typeof item?.image === "string" ? item.image : item?.image?.publicURL || "",
      alt: item?.alt || "Partner logo",
      href: item?.href || "",
      treatment: treatmentOf(item),
    }))
    .filter(item => item.image)

  if (!cmsLogos.length) return null
  const logoItems = cmsLogos

  return (
    <section className="rec-logo-banner">
      <div className="rec-shell rec-logo-banner__inner">
        <p className="rec-logo-banner__label">{section.label || "Industry partners"}</p>
        <div className="rec-logo-banner__row">
          {logoItems.map((item, index) => {
            const imageEl = (
              <img
                src={item.image}
                alt={item.alt || "Partner logo"}
                className={`rec-logo-banner__image${item.treatment}`}
                loading="lazy"
              />
            )

            if (item.href) {
              return (
                <a
                  href={item.href}
                  className="rec-logo-banner__item"
                  key={`${item.id || item.alt}-${index}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {imageEl}
                </a>
              )
            }

            return (
              <div className="rec-logo-banner__item" key={`${item.id || item.alt}-${index}`}>
                {imageEl}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

LogosSection.propTypes = { section: PropTypes.object }

export default LogosSection
