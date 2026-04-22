import { useState } from "react"
import type { AwardsProps, CardData } from "../../../types"
import SectionHeader from "../../shared/SectionHeader/SectionHeader"
import Card from "../../ui/Card/Card"
import "./Awards.css"

const CARDS_PER_VIEW_DESKTOP = 3

interface ArrowBtnProps {
    direction: "prev" | "next"
    onClick: () => void
    disabled: boolean
}

const ArrowBtn = ({ direction, onClick, disabled }: ArrowBtnProps) => (
    <button
        className={`awards__arrow awards__arrow--${direction}`}
        onClick={onClick}
        disabled={disabled}
        aria-label={direction === "prev" ? "Previous awards" : "Next awards"}
    >
        <img
            src={`/assets/icons/${direction === "prev" ? "left" : "right"}-arrow.svg`}
            alt=""
        />
    </button>
)

const Awards = ({ badge, title, subtitle, cards }: AwardsProps) => {
    const [currentIndex, setCurrentIndex] = useState<number>(0)

    const maxIndex = Math.max(0, cards.length - CARDS_PER_VIEW_DESKTOP)

    const goPrev = (): void => setCurrentIndex((prev) => Math.max(0, prev - 1))
    const goNext = (): void => setCurrentIndex((prev) => Math.min(maxIndex, prev + 1))

    return (
        <section id="awards" className="awards section-margin">

            <SectionHeader badge={badge} title={title} subtitle={subtitle} />

            {/* Slider */}
            <div className="awards__viewport">
                <div
                    className="awards__track"
                    style={{ "--index": currentIndex } as React.CSSProperties}
                >
                    {cards.map((card: CardData) => (
                        <div key={card.id} className="awards__slide">
                            <Card
                                icon={card.icon}
                                title={card.title}
                                description={card.description}
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Footer: count + arrows */}
            <div className="awards__footer">
                <span className="awards__count">
                    {cards.length - CARDS_PER_VIEW_DESKTOP} More Awards
                </span>
                <div className="awards__controls">
                    <ArrowBtn direction="prev" onClick={goPrev} disabled={currentIndex === 0} />
                    <ArrowBtn direction="next" onClick={goNext} disabled={currentIndex === maxIndex} />
                </div>
            </div>
            
        </section>
    )
}

export default Awards