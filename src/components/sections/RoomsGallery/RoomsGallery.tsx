import { useState, useEffect } from "react"
import type { RoomsGalleryProps, GalleryRoom } from "../../../types"
import SectionHeader from "../../shared/SectionHeader/SectionHeader"
import "./RoomsGallery.css"

//  Arrow Button 
interface ArrowBtnProps {
  direction: "prev" | "next"
  onClick: () => void
  disabled: boolean
}

const ArrowBtn = ({ direction, onClick, disabled }: ArrowBtnProps) => (
  <button
    className={`gallery__arrow gallery__arrow--${direction}`}
    onClick={onClick}
    disabled={disabled}
    aria-label={direction === "prev" ? "Previous image" : "Next image"}
  >
    <img
      src={`/assets/icons/${direction === "prev" ? "left" : "right"}-arrow.svg`}
      alt={direction}
    />
  </button>
)

//  Room Card 
const RoomCard = ({ room }: { room: GalleryRoom }) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [itemsPerView, setItemsPerView] = useState(4)

  useEffect(() => {
    const handleResize = () => {
      setItemsPerView(window.innerWidth <= 992 ? 1 : 4)
    }
    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const maxIndex = Math.max(0, room.images.length - itemsPerView)

  const goPrev = () => setCurrentIndex((prev) => Math.max(0, prev - 1))
  const goNext = () => setCurrentIndex((prev) => Math.min(maxIndex, prev + 1))

  return (
    <div 
      className="gallery__room-wrapper"
      style={{ 
        "--index": currentIndex,
        "--items-per-view": itemsPerView 
      } as React.CSSProperties}
    >

      <div className="gallery__images-viewport">
        <div className="gallery__images-track">
          {room.images.map((image) => (
            <div key={image.id} className="gallery__image-slide">
              <img src={image.src} alt={image.alt} className="gallery__image" />
            </div>
          ))}
        </div>
      </div>

      <div className="gallery__card">
        <div className="gallery__card-header-row">
          <h3 className="gallery__card-title">{room.title}</h3>
          <div className="gallery__card-controls">
            <ArrowBtn direction="prev" onClick={goPrev} disabled={currentIndex === 0} />
            <ArrowBtn direction="next" onClick={goNext} disabled={currentIndex === maxIndex} />
          </div>
        </div>
        <p className="gallery__card-description">{room.description}</p>
      </div>

    </div>
  )
}

//  Main Component 
const RoomsGallery = ({ badge, title, subtitle, rooms }: RoomsGalleryProps) => {
  const [activeFilter, setActiveFilter] = useState<string>("All")

  const filters = ["All", ...rooms.map((room) => room.category)]

  const filteredRooms = activeFilter === "All"
    ? rooms
    : rooms.filter((room) => room.category === activeFilter)

  return (
    <section id="gallery" className="gallery section-margin">
      <SectionHeader badge={badge} title={title} subtitle={subtitle} />

      {/*  Filters  */}
      <div className="gallery__filters">
        {filters.map((filter) => (
          <button
            key={filter}
            className={`gallery__filter-btn ${activeFilter === filter ? "gallery__filter-btn--active" : ""}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      {/*  Rooms Loop  */}
      <div className="gallery__rooms">
        {filteredRooms.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </div>
    </section>
  )
}

export default RoomsGallery