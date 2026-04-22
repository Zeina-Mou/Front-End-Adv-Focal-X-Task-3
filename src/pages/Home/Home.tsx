import Benefits from "../../components/sections/Benefits/Benefits"
import FAQ from "../../components/sections/Faq/Faq"
import HomeHero from "../../components/sections/HomeHero/HomeHero"
import Navigate from "../../components/sections/Navigat/Navigate"
import Testimonials from "../../components/sections/Testimonials/Testimonials"
import Footer from "../../components/shared/Footer/Footer"
import Navbar from "../../components/shared/NavBar/NavBar"
import TopBanner from "../../components/shared/TopBanner/TopBanner"
import { footerContactItems, footerLegalLinks, footerNavData, footerSocialLinks } from "../../data/footerData"
import { heroStats, benefitsData, testimonialsData, navigateData, faqData } from "../../data/homeData"
// Home Page
function Home() {
    return (
        <>
            <TopBanner />
            <Navbar />
            <HomeHero 
                image="/assets/images/Hero.png"
                badge="Welcome to Little Learners Academy"
                title="Where Young Minds Blossom and"
                titleHighlight="Dreams Take Flight."
                description="Our kinder garden school provides a nurturing and stimulating environment, fostering a love for learning that lasts a lifetime. Join us as we embark on an exciting educational journey together!"
                stats={heroStats}
            />
            <Benefits
                badge="Children Deserve Bright Future"
                title="Our Benefits"
                subtitle="With a dedicated team of experienced educators, state-of-the-art facilities, and a comprehensive curriculum, we aim to lay a strong foundation for your child's future."
                cards={benefitsData}
            />
            <Testimonials
                badge="Their Happy Words 🤗"
                title="Our Testimonials"
                subtitle="Our testimonials are heartfelt reflections of the nurturing environment we provide, where children flourish both academically and emotionally."
                testimonials={testimonialsData}
            />
            <FAQ {...faqData} />
            <Navigate {...navigateData} />
            <Footer
            navData={footerNavData}
            contactItems={footerContactItems}
            socialLinks={footerSocialLinks}
            legalLinks={footerLegalLinks}
            />
        </>
    )
}

export default Home
