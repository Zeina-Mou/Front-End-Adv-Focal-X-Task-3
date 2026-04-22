import type { CardData, RoomsGalleryProps, StudentLearnProps } from "../types"

export const speacialFeaturesData: CardData[] = [
    {
        id: 1,
        icon: "/assets/icons/book.svg",
        title: "Thematic Learning",
        description: "Our curriculum is centered around engaging themes that capture children's imaginations. Each theme integrates multiple subjects, making learning enjoyable and relevant."
    },
    {
        id: 2,
        icon: "/assets/icons/steam.svg",
        title: "STEAM Education",
        description: "We offer innovative STEAM (Science, Technology, Engineering, Arts, and Mathematics) programs that promote hands-on exploration, critical thinking, and problem-solving skills."
    },
    {
        id: 3,
        icon: "/assets/icons/immersion.svg",
        title: "Language Immersion",
        description: "Through language immersion programs, children have the opportunity to learn a second language, enhancing cognitive development and global awareness."
    },
    {
        id: 4,
        icon: "/assets/icons/art.svg",
        title: "Art and Creativity",
        description: "Art is celebrated at Little Learners Academy. Our art-focused activities encourage self-expression, creativity, and the appreciation of various art forms."
    },
    {
        id: 5,
        icon: "/assets/icons/sun.svg",
        title: "Outdoor Education",
        description: "Our expansive outdoor learning spaces provide a stimulating environment for children to explore nature, fostering a connection with the environment."
    },
    {
        id: 6,
        icon: "/assets/icons/star.svg",
        title: "Play-Based Learning",
        description: "Play is an integral part of early childhood education. Our play-based approach enhances social skills, emotional development, and imaginative thinking."
    }
]


export const studentLearnData: StudentLearnProps = {
    badge: "Our Features",
    title: "What Students Learn",
    subtitle: "At Little Learners Academy, we strive to cultivate a love for learning and equip children with essential skills for their future success. Our academic programs cover a wide range of subjects, allowing students to develop a strong foundation and discover their interests. Some key areas of learning include",
    items: [
        {
            id: 1,
            title: "Language Arts",
            description: "Reading, writing, storytelling, and communication skills.",
            image: "/assets/images/language-arts.png",
        },
        {
            id: 2,
            title: "Mathematics",
            description: "Number sense, basic operations, problem-solving, and logic.",
            image: "/assets/images/mathematics.png",
        },
        {
            id: 3,
            title: "Science",
            description: "Exploring the natural world through hands-on experiments and investigations.",
            image: "/assets/images/science.png",
        },
        {
            id: 4,
            title: "Social Studies",
            description: "Cultivating an understanding of diverse cultures and communities.",
            image: "/assets/images/social-studies.png",
        },
        {
            id: 5,
            title: "Arts and Crafts",
            description: "Encouraging creativity through various art forms and crafts.",
            image: "/assets/images/arts-crafts.png",
        },
        {
            id: 6,
            title: "Physical Education",
            description: "Promoting physical fitness, coordination, and teamwork.",
            image: "/assets/images/physical-education.png",
        },
    ],
}

export const roomsGalleryData: RoomsGalleryProps = {
    badge: "Our Gallery",
    title: "Our Rooms Gallery",
    subtitle: "Step into our Gallery and immerse yourself in a visual journey of cherished moments and unforgettable experiences at our kindergarten school.",
    rooms: [
        {
            id: 1,
            category: "Classrooms",
            title: "Classrooms",
            description: "Our well-equipped classrooms are designed to provide a nurturing and stimulating learning environment. Each classroom is thoughtfully arranged to inspire creativity, curiosity, and engagement.",
            images: [
                { id: 1, src: "/assets/images/classroom-1.png", alt: "Classroom 1" },
                { id: 2, src: "/assets/images/classroom-2.png", alt: "Classroom 2" },
                { id: 3, src: "/assets/images/classroom-3.png", alt: "Classroom 3" },
                { id: 4, src: "/assets/images/classroom-4.png", alt: "Classroom 4" },
                { id: 5, src: "/assets/images/classroom-1.png", alt: "Classroom 5" },
                { id: 6, src: "/assets/images/classroom-3.png", alt: "Classroom 6" },
                { id: 7, src: "/assets/images/classroom-2.png", alt: "Classroom 7" },
            ],
        },
        {
            id: 2,
            category: "Library",
            title: "Library",
            description: "Our expansive library is a treasure trove of books, fostering a love for reading and supporting students' literacy development.",
            images: [
                { id: 1, src: "/assets/images/library-1.png", alt: "Library 1" },
                { id: 2, src: "/assets/images/library-2.png", alt: "Library 2" },
                { id: 3, src: "/assets/images/library-3.png", alt: "Library 3" },
                { id: 4, src: "/assets/images/library-4.png", alt: "Library 4" },
                { id: 5, src: "/assets/images/library-2.png", alt: "Library 5" },
                { id: 6, src: "/assets/images/library-1.png", alt: "Library 6" },
                { id: 7, src: "/assets/images/library-3.png", alt: "Library 7" },
            ],
        },
        {
            id: 3,
            category: "Science Lab",
            title: "Science Lab",
            description: "Our hands-on science lab allows students to conduct experiments and explore scientific concepts in a fun and interactive way.",
            images: [
                { id: 1, src: "/assets/images/science-1.png", alt: "Science Lab 1" },
                { id: 2, src: "/assets/images/science-2.png", alt: "Science Lab 2" },
                { id: 3, src: "/assets/images/science-3.png", alt: "Science Lab 3" },
                { id: 4, src: "/assets/images/science-4.png", alt: "Science Lab 4" },
                { id: 5, src: "/assets/images/science-2.png", alt: "Science Lab 5" },
                { id: 6, src: "/assets/images/science-1.png", alt: "Science Lab 6" },
                { id: 7, src: "/assets/images/science-3.png", alt: "Science Lab 7" },
            ],
        },
        {
            id: 4,
            category: "Computer Lab",
            title: "Computer Lab",
            description: "Equipped with age-appropriate technology, the computer lab enhances students' digital literacy and computational skills.",
            images: [
                { id: 1, src: "/assets/images/computer-1.png", alt: "Computer Lab 1" },
                { id: 2, src: "/assets/images/computer-2.png", alt: "Computer Lab 2" },
                { id: 3, src: "/assets/images/computer-3.png", alt: "Computer Lab 3" },
                { id: 4, src: "/assets/images/computer-4.png", alt: "Computer Lab 4" },
                { id: 5, src: "/assets/images/computer-2.png", alt: "Computer Lab 5" },
                { id: 6, src: "/assets/images/computer-1.png", alt: "Computer Lab 6" },
                { id: 7, src: "/assets/images/computer-3.png", alt: "Computer Lab 7" },
            ],
        },
        {
            id: 5,
            category: "Garden and Nature Area",
            title: "Garden and Nature Area",
            description: "Our garden and nature area offer an opportunity for children to connect with nature and learn about plants and the environment.",
            images: [
                { id: 1, src: "/assets/images/garden-1.png", alt: "Garden 1" },
                { id: 2, src: "/assets/images/garden-2.png", alt: "Garden 2" },
                { id: 3, src: "/assets/images/garden-3.png", alt: "Garden 3" },
                { id: 4, src: "/assets/images/garden-4.png", alt: "Garden 4" },
                { id: 5, src: "/assets/images/garden-1.png", alt: "Garden 5" },
                { id: 6, src: "/assets/images/garden-3.png", alt: "Garden 6" },
                { id: 7, src: "/assets/images/garden-2.png", alt: "Garden 7" },
            ],
        },
    ],
}