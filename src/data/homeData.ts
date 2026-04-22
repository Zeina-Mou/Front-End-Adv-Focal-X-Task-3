import type { CardData, HeroStat } from "../types"
import type { Testimonial } from "../types"

export const heroStats: HeroStat[] = [
    { title: "+7000", description: "Students Passed Out" },
    { title: "+37", description: "Awards & Recognitions" },
    { title: "+15", description: "Experience Educators" },
]

// Benefits 
export const benefitsData: CardData[] = [
    {
        id: 1,
        icon: "/assets/icons/graduation.svg",
        title: "Holistic Learning Approach",
        description:
            "Our curriculum focuses on nurturing cognitive, social, emotional, and physical development, ensuring a well-rounded education.",
    },
    {
        id: 2,
        icon: "/assets/icons/crown.svg",
        title: "Experienced Educators",
        description:
            "Our passionate and qualified teachers create a supportive and stimulating learning environment.",
    },
    {
        id: 3,
        icon: "/assets/icons/mask.svg",
        title: "Nurturing Environment",
        description:
            "We prioritize safety and provide a warm and caring atmosphere for every child.",
    },
    {
        id: 4,
        icon: "/assets/icons/flag.svg",
        title: "Play-Based Learning",
        description:
            "We believe in the power of play to foster creativity, problem-solving skills, and imagination.",
    },
    {
        id: 5,
        icon: "/assets/icons/soccer.svg",
        title: "Individualized Attention",
        description:
            "Our small class sizes enable personalized attention, catering to each child's unique needs.",
    },
    {
        id: 6,
        icon: "/assets/icons/team.svg",
        title: "Parent Involvement",
        description:
            "We foster a strong parent-school partnership to ensure seamless communication and collaboration.",
    },
]

// Testimonial
export const testimonialsData: Testimonial[] = [
    {
        id: 1,
        name: "Jennifer B",
        rating: 5,
        review: "Little Learners Academy has been a second home for my child. The caring staff and engaging programs have made her excited to go to school every day!",
        image: "/assets/icons/jenniver.svg",
    },
    {
        id: 2,
        name: "David K",
        rating: 5,
        review: "Choosing Little Learners Academy for my daughter was the best decision. She has thrived in their nurturing and stimulating environment.",
        image: "/assets/icons/David.svg",
    },
    {
        id: 3,
        name: "Emily L",
        rating: 5,
        review: "My son's social and academic growth has been remarkable since joining Little Learners Academy. I am grateful for the supportive and dedicated teachers.",
        image: "/assets/icons/Emily.svg",
    },
    {
        id: 4,
        name: "David O",
        rating: 5,
        review: "My son's social and academic growth has been remarkable since joining Little Learners Academy. I am grateful for the supportive and dedicated teachers.",
        image: "/assets/icons/David.svg",
    },
    {
        id: 5,
        name: "Emily L",
        rating: 5,
        review: "My son's social and academic growth has been remarkable since joining Little Learners Academy. I am grateful for the supportive and dedicated teachers.",
        image: "/assets/icons/Emily.svg",
    },
    {
        id: 6,
        name: "Jennifer C",
        rating: 5,
        review: "My son's social and academic growth has been remarkable since joining Little Learners Academy. I am grateful for the supportive and dedicated teachers.",
        image: "/assets/icons/jenniver.svg",
    },
    {
        id: 7,
        name: "Emily L",
        rating: 5,
        review: "My son's social and academic growth has been remarkable since joining Little Learners Academy. I am grateful for the supportive and dedicated teachers.",
        image: "/assets/icons/Emily.svg",
    },
]