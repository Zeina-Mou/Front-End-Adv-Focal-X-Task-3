import type { HomeHeroProps } from "../../../types"
import "./HomeHero.css"

const HomeHero = ({image ,badge ,title ,titleHighlight ,description ,stats,}: HomeHeroProps) => {
    return (
        <section className="home-hero section-margin">
            
            <img src={image} alt="hero" className="home-hero__image" />

            <div className="home-hero__content">

                <p className="home-hero__badge">{badge}</p>

                <h1 className="home-hero__title">
                    {title}{" "}
                    <span className="home-hero__title-highlight">{titleHighlight}</span>
                </h1>

                <p className="home-hero__description">{description}</p>

                <div className="home-hero__stats">
                    {stats.map((stat, index) => (
                    <div key={index} className="home-hero__stat">
                        <h3 className="home-hero__stat-value">{stat.title}</h3>
                        <p className="home-hero__stat-label">{stat.description}</p>
                    </div>
                    ))}
                </div>
                
            </div>
        </section>
    )
}

export default HomeHero