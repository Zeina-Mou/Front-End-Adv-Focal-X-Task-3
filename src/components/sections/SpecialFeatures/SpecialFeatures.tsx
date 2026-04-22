import type { CardsSectionProps } from "../../../types"
import SectionHeader from "../../shared/SectionHeader/SectionHeader"
import Card from "../../ui/Card/Card"

const SpecialFeatures = ({ badge, title, subtitle, cards }: CardsSectionProps) => {
    return (
        <section id="special-features" className="benefits section-margin">
            <SectionHeader badge={badge} title={title} subtitle={subtitle} />
            <div className="benefits__grid">
                {cards.map((card) => (
                    <Card
                        key={card.id}
                        icon={card.icon}
                        title={card.title}
                        description={card.description}
                    />
                ))}
            </div>
        </section>
    )
}

export default SpecialFeatures