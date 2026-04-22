import { useState } from "react"
import { FiPlus, FiMinus } from "react-icons/fi"
import type { FaqProps, FaqItem } from "../../../types"
import SectionHeader from "../../shared/SectionHeader/SectionHeader"
import "./FAQ.css"

interface FaqItemCardProps {
    item: FaqItem
    index: number
    openIndex: number | null
    toggle: (index: number) => void
}

const FaqItemCard = ({ item, index, openIndex, toggle }: FaqItemCardProps) => {
    const isOpen = openIndex === index
    return (
        <div
            className={`faq__item ${isOpen ? "faq__item--open" : ""}`}
            onClick={() => toggle(index)}
        >
            <div className="faq__row">
                <div className="faq__content">
                    <h3 className="faq__question">{item.question}</h3>
                    {isOpen && <p className="faq__answer">{item.answer}</p>}
                </div>
                <span className="faq__icon">
                    {isOpen ? <FiMinus /> : <FiPlus />}
                </span>
            </div>
        </div>
    )
}

const FAQ = ({ badge, title, subtitle, items }: FaqProps) => {
    const [openIndex, setOpenIndex] = useState<number | null>(null)

    const toggle = (index: number) => {
        setOpenIndex((prev) => (prev === index ? null : index))
    }

    const half = Math.ceil(items.length / 2)
    const col1 = items.slice(0, half)
    const col2 = items.slice(half)

    return (
        <section className="faq section-margin">

            <SectionHeader badge={badge} title={title} subtitle={subtitle} />

            <div className="faq__grid">

                <div className="faq__column">
                    {col1.map((item, i) => (
                        <FaqItemCard
                            key={item.id}
                            item={item}
                            index={i}
                            openIndex={openIndex}
                            toggle={toggle}
                        />
                    ))}
                </div>

                <div className="faq__column">
                    {col2.map((item, i) => (
                        <FaqItemCard
                            key={item.id}
                            item={item}
                            index={half + i}
                            openIndex={openIndex}
                            toggle={toggle}
                        />
                    ))}
                </div>

            </div>

        </section>
    )
}

export default FAQ