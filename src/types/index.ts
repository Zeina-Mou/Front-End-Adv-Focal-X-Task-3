// Header Sections
export interface SectionHeaderProps {
    badge?: string
    title: string
    subtitle?: string
}

// HomeHero 
export interface HeroStat {
    title: string 
    description: string 
}

export interface HomeHeroProps {
    image: string
    badge: string
    title: string
    titleHighlight: string
    description: string
    stats: HeroStat[]
}

// PageHero - About & Academics
export interface PageHeroProps {
    badge?: string
    title: string
    description: string
}
// Cards - OurBenefit & Our Special Features & Our Awards and Recognitions
export interface CardProps {
    icon: string
    title: string
    description: string
}

export interface CardData extends CardProps {
    id: number
}

export interface CardsSectionProps {
    badge: string
    title: string
    subtitle: string
    cards: CardData[]
}

// Testimonial
export interface Testimonial {
    id: number
    name: string
    rating: number
    review: string
    image: string
}

export interface TestimonialsProps {
    badge: string
    title: string
    subtitle: string
    testimonials: Testimonial[]
}

export interface TestimonialCardProps {
    testimonial: Testimonial
}

// Mission & Vision
export interface MissionVisionItem {
    title: string
    description: string
    icon: string
}

export interface MissionVisionsProps {
    badge: string
    title: string
    subtitle: string
    mission: MissionVisionItem
    vision: MissionVisionItem
}

// Award
export interface AwardsProps {
    badge: string
    title: string
    subtitle: string
    cards: CardData[]
}

// Our History
export interface HistoryItem {
    year: string
    title: string
    description: string
    icon: string
}

export interface HistoryProps {
    badge: string
    title: string
    subtitle: string
    items: HistoryItem[]
}

// Team Member
export interface TeamMember {
    id: number
    name: string
    image: string
    qualification: string
    description: string
}

export interface TeamMembersProps {
    badge: string
    title: string
    subtitle: string
    members: TeamMember[]
}

// What Students Learn
export interface StudentLearnItem {
    id: number
    title: string
    description: string
    image: string
}

export interface StudentLearnProps {
    badge: string
    title: string
    subtitle: string
    items: StudentLearnItem[]
}

// Our Room Gallery
export interface GalleryImage {
    id: number
    src: string
    alt: string
}

export interface GalleryRoom {
    id: number
    category: string
    title: string
    description: string
    images: GalleryImage[]
}

export interface RoomsGalleryProps {
    badge: string
    title: string
    subtitle: string
    rooms: GalleryRoom[]
}

//Footer
export interface ContactItem {
    icon: string
    type: string
    text: string
}

export interface NavLink {
    href: string
    label: string
}

export interface NavGroup {
    id: number
    title: string
    links: NavLink[]
}

export interface SocialLink {
    href: string
    platform: string
}

export interface LegalLink {
    href: string
    label: string
}

export interface FooterProps {
    navData: NavGroup[]
    contactItems: ContactItem[]
    socialLinks: SocialLink[]
    legalLinks: LegalLink[]
}

export interface NavItem {
    id: number
    title: string
    description: string
    path: string
}

export interface NavigateProps {
    badge: string
    title: string
    subtitle: string
    items: NavItem[]
}

export interface FaqItem {
    id: number
    question: string
    answer: string
}

export interface FaqProps {
    badge: string
    title: string
    subtitle: string
    items: FaqItem[]
}