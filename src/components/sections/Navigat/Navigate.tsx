import { Link } from "react-router-dom"
import { FaArrowRight } from "react-icons/fa"
import type { NavigateProps, NavItem } from "../../../types"
import SectionHeader from "../../shared/SectionHeader/SectionHeader"
import "./Navigate.css"

const Navigate = ({ badge, title, subtitle, items }: NavigateProps) => {
    return (
        <section className="nav-pages section-margin">

            <SectionHeader badge={badge} title={title} subtitle={subtitle} />

            <div className="nav-pages__grid">
                {items.map((item: NavItem) => (
                    <div className="nav-pages__card" key={item.id}>
                    
                        <h3 className="nav-pages__card-title">{item.title}</h3>

                        <div className="nav-pages__card-liner">
                            <span className="nav-pages__card-liner-bar nav-pages__card-liner-bar--first" />
                            <span className="nav-pages__card-liner-bar" />
                            <span className="nav-pages__card-liner-bar" />
                            <span className="nav-pages__card-liner-bar" />
                            <span className="nav-pages__card-liner-bar" />
                            <span className="nav-pages__card-liner-bar nav-pages__card-liner-bar--last" />
                        </div>

                        <p className="nav-pages__card-description">{item.description}</p>

                        <Link className="nav-pages__card-btn" to={item.path}>
                            Learn More <FaArrowRight />
                        </Link>
                    
                    </div>
                ))}
            </div>
            
        </section>
    )
}

export default Navigate