import type { CardProps } from "../../../types"
import "./Card.css"

const Card = ({ icon, title, description }: CardProps) => {
  return (
    <div className="card">
      <div className="card__icon">
        <img src={icon} alt={title} />
      </div>
      <div className="card__body">
        <h3 className="card__title">{title}</h3>
        <p className="card__description">{description}</p>
      </div>
    </div>
  )
}

export default Card