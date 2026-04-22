import type { StudentLearnProps, StudentLearnItem } from "../../../types"
import SectionHeader from "../../shared/SectionHeader/SectionHeader"
import "./WhatStudentsLearn.css"

const WhatStudentsLearn = ({ badge, title, subtitle, items }: StudentLearnProps) => {
  return (
    <section className="students-learn section-margin">

      <SectionHeader badge={badge} title={title} subtitle={subtitle} />

      <div className="students-learn__grid">
        {items.map((item: StudentLearnItem) => (
          <div key={item.id} className="students-learn__card">
          <div className="students-learn__connector" />
            <img
              src={item.image}
              alt={item.title}
              className="students-learn__image"
            />

            <div className="students-learn__body">
              <h3 className="students-learn__title">{item.title}</h3>
              <p className="students-learn__description">{item.description}</p>
            </div>

          </div>
        ))}
      </div>

    </section>
  )
}

export default WhatStudentsLearn