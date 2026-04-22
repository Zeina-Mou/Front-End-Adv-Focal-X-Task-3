import Footer from "../../components/shared/Footer/Footer"
import Navbar from "../../components/shared/NavBar/NavBar"
import TopBanner from "../../components/shared/TopBanner/TopBanner"
import { footerContactItems, footerLegalLinks, footerNavData, footerSocialLinks } from "../../data/footerData"

const StudentLife = () => {
    return (
        <>
            <TopBanner />
            <Navbar />
            <Footer
            navData={footerNavData}
            contactItems={footerContactItems}
            socialLinks={footerSocialLinks}
            legalLinks={footerLegalLinks}
            />
        </>
    )
}

export default StudentLife
