import { useState } from "react"
import type { TestimonialsProps, Testimonial } from "../../../types"
import SectionHeader from "../../shared/SectionHeader/SectionHeader"
import TestimonialCard from "../../ui/TestimonialCards/TestimonialCard"
import "./Testimonials.css"

const CARDS_PER_VIEW_DESKTOP = 3

interface ArrowBtnProps {
    direction: "prev" | "next"
    onClick: () => void
    disabled: boolean
}

const ArrowBtn = ({ direction, onClick, disabled }: ArrowBtnProps) => (
    <button
        className={`testimonials__arrow testimonials__arrow--${direction}`}
        onClick={onClick}
        disabled={disabled}
        aria-label={direction === "prev" ? "Previous testimonial" : "Next testimonial"}
    >
        <img src={`/assets/icons/${direction === "prev" ? "left" : "right"}-arrow.svg`} alt="" />
    </button>
)

const Testimonials = ({ badge, title, subtitle, testimonials }: TestimonialsProps) => {
    const [currentIndex, setCurrentIndex] = useState<number>(0)

    const maxIndex = Math.max(0, testimonials.length - CARDS_PER_VIEW_DESKTOP)

    const goPrev = (): void => setCurrentIndex((prev) => Math.max(0, prev - 1))
    const goNext = (): void => setCurrentIndex((prev) => Math.min(maxIndex, prev + 1))

    return (
        <section id="testimonials" className="testimonials section-margin">
            
            <SectionHeader badge={badge} title={title} subtitle={subtitle} />

            {/*  Slider  */}
            <div className="testimonials__slider">

                <ArrowBtn direction="prev" onClick={goPrev} disabled={currentIndex === 0} />

                <div className="testimonials__viewport">
                    <div
                        className="testimonials__track"
                        style={{ "--index": currentIndex } as React.CSSProperties}
                    >
                        {testimonials.map((testimonial: Testimonial) => (
                            <div key={testimonial.id} className="testimonials__slide">
                                <TestimonialCard testimonial={testimonial} />
                            </div>
                        ))}
                    </div>
                </div>

                <ArrowBtn direction="next" onClick={goNext} disabled={currentIndex === maxIndex} />

            </div>
                
            {/*  Mobile Controls  */}
            <div className="testimonials__mobile-controls">
                <ArrowBtn direction="prev" onClick={goPrev} disabled={currentIndex === 0} />
                <ArrowBtn direction="next" onClick={goNext} disabled={currentIndex === maxIndex} />
            </div>
                
        </section>
    )
}

export default Testimonials