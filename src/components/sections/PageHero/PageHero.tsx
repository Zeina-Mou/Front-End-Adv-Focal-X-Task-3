import type { PageHeroProps } from "../../../types"
import "./PageHero.css"

const PageHero = ({ badge, title, description }: PageHeroProps) => {
    return (
        <section className="page-hero section-margin">
            
            <img
                src="/assets/icons/Abstract.svg"
                alt=""
                aria-hidden="true"
                className="page-hero__decoration"
            />

            <div className="page-hero__left">
                {badge && (
                    <span className="page-hero__badge">{badge}</span>
                )}
                <h1 className="page-hero__title">{title}</h1>
            </div>
            
            <p className="page-hero__description">{description}</p>
            
        </section>
    )
}

export default PageHero