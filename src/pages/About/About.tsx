import Awards from "../../components/sections/Awards/Awards"
import History from "../../components/sections/History/History"
import MissionVisions from "../../components/sections/MissionVision/MissionVision"
import PageHero from "../../components/sections/PageHero/PageHero"
import TeamMembers from "../../components/sections/TeamMember/TeamMember"
import Footer from "../../components/shared/Footer/Footer"
import Navbar from "../../components/shared/NavBar/NavBar"
import TopBanner from "../../components/shared/TopBanner/TopBanner"
import { awardsData, historyData, missionVisionsData, teamMembersData } from "../../data/aboutData"
import { footerContactItems, footerLegalLinks, footerNavData, footerSocialLinks } from "../../data/footerData"
// About Page
const About = () => {
    return (
        <>
            <TopBanner />
            <Navbar />
            <PageHero 
                badge="Overview"
                title="Welcome to Little Learners Academy"
                description="A leading kinder garden school dedicated to providing a 
                nurturing and stimulating environment for young learners. With a 
                commitment to excellence in early education, we believe in shaping curious minds and 
                building a strong foundation for a lifelong love of learning. Our holistic approach fosters 
                intellectual, social, emotional, and physical development, ensuring that each child reaches 
                their full potential."
            />
            <MissionVisions {...missionVisionsData} />
            <Awards {...awardsData} />
            <History {...historyData} />
            <TeamMembers {...teamMembersData} />
            <Footer
            navData={footerNavData}
            contactItems={footerContactItems}
            socialLinks={footerSocialLinks}
            legalLinks={footerLegalLinks}
            />
        </>
    )
}

export default About
