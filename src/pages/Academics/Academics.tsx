import PageHero from "../../components/sections/PageHero/PageHero"
import RoomsGallery from "../../components/sections/RoomsGallery/RoomsGallery"
import SpecialFeatures from "../../components/sections/SpecialFeatures/SpecialFeatures"
import WhatStudentsLearn from "../../components/sections/WhatStudentsLearn/WhatStudentsLearn"
import Footer from "../../components/shared/Footer/Footer"
import Navbar from "../../components/shared/NavBar/NavBar"
import TopBanner from "../../components/shared/TopBanner/TopBanner"
import { roomsGalleryData, speacialFeaturesData, studentLearnData } from "../../data/academicsData"
import { footerContactItems, footerLegalLinks, footerNavData, footerSocialLinks } from "../../data/footerData"
// Academics Page
const Academics = () => {
    return (
        <>
            <TopBanner />
            <Navbar />
            <PageHero
                badge="Academics"
                title="Nurturing Young Minds for Success"
                description="Welcome to our Academics page, where we take pride in providing a comprehensive and 
                stimulating educational experience for your child. Our kindergarten school's academic program is 
                thoughtfully designed to foster a love for learning while building a strong foundation of essential 
                skills and knowledge. From language arts and mathematics to science and social studies, our curriculum 
                is carefully crafted to spark curiosity and encourage active exploration."
            />
            <SpecialFeatures 
                badge="Our Features"
                title="Our Special Features"
                subtitle="Our kinder garden school provides a nurturing and stimulating environment,
                fostering a love for learning that lasts a lifetime. 
                Join us as we embark on an exciting educational journey together!"
                cards={speacialFeaturesData}
            />
            <WhatStudentsLearn {...studentLearnData} />
            <RoomsGallery {...roomsGalleryData} />
            <Footer
            navData={footerNavData}
            contactItems={footerContactItems}
            socialLinks={footerSocialLinks}
            legalLinks={footerLegalLinks}
            />
        </>
    )
}

export default Academics
