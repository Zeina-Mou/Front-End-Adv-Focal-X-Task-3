import type { CardData, FaqProps, HeroStat, NavigateProps } from "../types"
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

// Navigate
export const navigateData: NavigateProps = {
    badge: "Explore More",
    title: "Navigate through our Pages",
    subtitle: "Your gateway to discovering a wealth of valuable information about our kindergarten school. Feel free to explore and learn more about the enriching experiences that await your child at our kindergarten school",
    items: [
        {
            id: 1,
            title: "About Us",
            description: "Discover our Mission, Values, and our unwavering commitment to providing the best learning experience for your child. Learn about our passionate educators and our engaging approach to early education.",
            path: "/about",
        },
        {
            id: 2,
            title: "Academics",
            description: "Delve into our comprehensive academic programs designed to stimulate young minds, foster creativity, and encourage a love for learning. Explore our well-rounded curriculum that nurtures both intellectual and social development.",
            path: "/academics",
        },
        {
            id: 3,
            title: "Student Life",
            description: "Peek into the vibrant and enriching world of Student Life at Little Learners Academy. Discover the array of extracurricular activities, arts and crafts, sports, and social events that make our school experience truly memorable.",
            path: "/student-life",
        },
        {
            id: 4,
            title: "Admissions",
            description: "Learn about our Enrollment Process and how to secure your child's place at Little Learners Academy. Find information about our admission requirements, application deadlines, and available spaces.",
            path: "/admissions",
        },
    ],
}

// Faq
export const faqData: FaqProps = {
    badge: "Solutions For The Doubts",
    title: "Frequently Asked Questions",
    subtitle: "Find all the essential information you need in our FAQ section, designed to address the most frequently asked questions and help you make informed decisions for your child's education.",
    items: [
        {
            id: 1,
            question: "What are the school hours at Little Learners Academy?",
            answer: "Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up.",
        },
        {
            id: 2,
            question: "Is there a uniform policy for students?",
            answer: "Yes, we have a uniform policy to promote a sense of community and equality among students.",
        },
        {
            id: 3,
            question: "What extracurricular activities are available for students?",
            answer: "We offer a wide range of extracurricular activities including sports, arts, music, and coding clubs.",
        },
        {
            id: 4,
            question: "What extracurricular activities are available for students?",
            answer: "We offer a wide range of extracurricular activities including sports, arts, music, and coding clubs.",
        },
        {
            id: 5,
            question: "How do you handle food allergies and dietary restrictions?",
            answer: "We take food allergies very seriously and work closely with parents to ensure safe meal options for every child.",
        },
        {
            id: 6,
            question: "What is the teacher-to-student ratio at Little Learners Academy?",
            answer: "We maintain a low teacher-to-student ratio to ensure personalized attention for every child.",
        },
        {
            id: 7,
            question: "How do you handle discipline and behavior management?",
            answer: "We use positive reinforcement strategies to encourage good behavior and address challenges constructively.",
        },
        {
            id: 8,
            question: "How do I apply for admission to Little Learners Academy?",
            answer: "You can apply through our website or visit us in person. Our admissions team will guide you through the process.",
        },
    ],
}