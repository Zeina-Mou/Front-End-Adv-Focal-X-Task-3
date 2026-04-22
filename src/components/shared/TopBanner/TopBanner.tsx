import { useEffect, useState } from "react"
import "./TopBanner.css"

const TopBanner = () => {

    const [bannerBg, setBannerBg] = useState('/assets/images/TopBanner-desktop.png')

    useEffect(() => {
        const updateBg = () => {
            const width = window.innerWidth
            
            if (width <= 992) {
                setBannerBg('/assets/images/TopBanner-mobile.png')
            } else if (width <= 1440) {
                setBannerBg('/assets/images/TopBanner-lap.png')
            } else {
                setBannerBg('/assets/images/TopBanner-desktop.png')
            }
        }

        updateBg()

        
        window.addEventListener('resize', updateBg)

        return () => window.removeEventListener('resize', updateBg)
    }, [])

    return (
        <div className="top-banner nav-margin">
            <img
                src={bannerBg}
                alt=""
                className="top-banner__bg"
            />
            <p className="top-banner__text">
                Admission is Open, Grab your seat now
            </p>
            <img
                src="/assets/icons/Arrow.svg"
                alt="arrow"
                className="top-banner__arrow"
            />
        </div>
    )
}

export default TopBanner