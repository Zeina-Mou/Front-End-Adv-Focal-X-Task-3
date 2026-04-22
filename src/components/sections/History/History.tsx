import type { HistoryProps, HistoryItem } from "../../../types"
import SectionHeader from "../../shared/SectionHeader/SectionHeader"
import "./History.css"

const History = ({ badge, title, subtitle, items }: HistoryProps) => {
    return (
        <section id="history" className="history section-margin">

            <SectionHeader badge={badge} title={title} subtitle={subtitle} />

            <div className="history__container">

                <div className="history__spine" />

            {items.map((item: HistoryItem, index: number) => (
            <div key={index} className="history__row">

                <div className="history__year-box">

                    <div className="history__branch">
                        <div className="history__node" />
                        <div className="history__branch-line" />
                        <div className="history__node" />
                    </div>

                    <img src={item.icon} alt="" aria-hidden="true" className="history__year-icon" />
                    <span className="history__year">{item.year}</span>
                </div>

                <div className="history__right">
                    <h3 className="history__item-title">{item.title}</h3>
                    <p className="history__item-description">{item.description}</p>
                </div>

            </div>
            ))}

        </div>
    </section>
    )
}

export default History