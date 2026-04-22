import type { SectionHeaderProps } from "../../../types"
import "./SectionHeader.css"

const SectionHeader = ({ badge, title, subtitle }: SectionHeaderProps) => {
  return (
    <div className="section-header">
      {badge && <p className="section-header__badge">{badge}</p>}
      <h2 className="section-header__title">{title}</h2>
      {subtitle && <p className="section-header__subtitle">{subtitle}</p>}
    </div>
  )
}

export default SectionHeader