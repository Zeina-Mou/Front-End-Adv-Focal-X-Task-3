import type { MissionVisionsProps } from "../../../types"
import SectionHeader from "../../shared/SectionHeader/SectionHeader"
import "./MissionVision.css"

const MissionVisions = ({ badge, title, subtitle, mission, vision }: MissionVisionsProps) => {
  return (
    <section id="mission" className="mission-visions section-margin">

      <SectionHeader badge={badge} title={title} subtitle={subtitle} />

      <div className="mission-visions__grid">

        {/* Mission */}
        <div className="mission-visions__card">
          <div className="mission-visions__card-header">
            <h3 className="mission-visions__card-title">{mission.title}</h3>
            <img
              src={mission.icon}
              alt={mission.title}
              className="mission-visions__card-icon"
            />
          </div>
          <p className="mission-visions__card-description">{mission.description}</p>
        </div>

        {/* Vision */}
        <div className="mission-visions__card">
          <div className="mission-visions__card-header">
            <h3 className="mission-visions__card-title">{vision.title}</h3>
            <img
              src={vision.icon}
              alt={vision.title}
              className="mission-visions__card-icon"
            />
          </div>
          <p className="mission-visions__card-description">{vision.description}</p>
        </div>

      </div>
    </section>
  )
}

export default MissionVisions