import type { TeamMembersProps, TeamMember } from "../../../types"
import SectionHeader from "../../shared/SectionHeader/SectionHeader"
import "./TeamMember.css"

const TeamMembers = ({ badge, title, subtitle, members }: TeamMembersProps) => {
  return (
    <section id="team" className="team section-margin">

      <SectionHeader badge={badge} title={title} subtitle={subtitle} />

      <div className="team__grid">
        {members.map((member: TeamMember) => (
          <div key={member.id} className="team__card">

            <div className="team__card-header">

              <div className="team__card-info">
                <img
                  src={member.image}
                  alt={member.name}
                  className="team__card-image"
                />
                <h3 className="team__card-name">{member.name}</h3>
              </div>

              <button className="team__card-btn" aria-label="Contact">
                <img
                  src="/assets/icons/email.svg"
                  alt="email"
                  className="team__card-icon"
                />
              </button>

            </div>

            <div className="team__card-body">
              <h4 className="team__card-qualification">
                Qualification: {member.qualification}
              </h4>
              <p className="team__card-description">{member.description}</p>
            </div>

          </div>
        ))}
      </div>

    </section>
  )
}

export default TeamMembers