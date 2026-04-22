import type { MissionVisionsProps, AwardsProps, HistoryProps, TeamMembersProps} from "../types"

// Mission & Vision
export const missionVisionsData: MissionVisionsProps = {
    badge: "Mission & Visions",
    title: "Our Mission & Visions",
    subtitle: "We are here to provide a nurturing and inclusive environment where young minds can thrive, fostering a love for learning and personal growth.",
    mission: {
        title: "Mission",
        icon: "/assets/icons/mission.svg",
        description: "At Little Learners Academy, our mission is to inspire a passion for learning and empower young minds to become confident, compassionate, and creative individuals. We strive to create a safe and inclusive space where children thrive academically, socially, and emotionally, setting the stage for a successful educational journey.",
    },
    vision: {
        title: "Vision",
        icon: "/assets/icons/vision.svg",
        description: "Our vision is to be a beacon of educational excellence, where children are encouraged to explore, discover, and express their unique talents. We aim to foster a generation of lifelong learners equipped with critical thinking, empathy, and a deep appreciation for diversity.",
    },
}

// Award
export const awardsData: AwardsProps = {
    badge: "Our Achievements",
    title: "Our Awards and Recognitions",
    subtitle: "Little Learners Academy takes pride in our commitment to delivering high-quality education and outstanding student experiences. We are honored to have received various awards and recognitions for our dedication to early childhood education.",
    cards: [
        {
            id: 1,
            icon: "/assets/icons/award1.svg",
            title: "Outstanding Early Childhood Education Award",
            description: "Presented by the National Association for the Education of Young Children (NAEYC) in recognition of Little Learners Academy's commitment to delivering exceptional early childhood education and fostering a nurturing learning environment.",
        },
        {
            id: 2,
            icon: "/assets/icons/award2.svg",
            title: "Innovative STEAM Education Award",
            description: "Awarded by the Education Excellence Association for our pioneering efforts in introducing innovative STEAM (Science, Technology, Engineering, Arts, and Mathematics) programs that ignite creativity and critical thinking in young learners.",
        },
        {
            id: 3,
            icon: "/assets/icons/award3.svg",
            title: "Environmental Stewardship Award",
            description: "Received from the Green Earth Society for our dedication to environmental education, sustainable practices, and fostering a love for nature in our students.",
        },
        {
            id: 4,
            icon: "/assets/icons/award2.svg",
            title: "Excellence in Inclusive Education",
            description: "Recognized for our commitment to providing an inclusive environment where every child feels valued and supported in their educational journey.",
        },
        {
            id: 5,
            icon: "/assets/icons/award3.svg",
            title: "Community Engagement Award",
            description: "Honored for our outstanding efforts in building strong partnerships with families and the wider community to enhance the educational experience.",
        },
        {
            id: 6,
            icon: "/assets/icons/award1.svg",
            title: "Innovation in Early Learning",
            description: "Awarded for our creative approaches to early childhood education that prepare students for future academic success.",
        },
        {
            id: 7,
            icon: "/assets/icons/award3.svg",
            title: "Safe Learning Environment Award",
            description: "Recognized for maintaining the highest standards of safety and wellbeing for all students in our care.",
        },
        {
            id: 8,
            icon: "/assets/icons/award2.svg",
            title: "Parent Partnership Excellence",
            description: "Awarded for our exceptional commitment to fostering strong relationships between educators and families.",
        },
    ],
}

// Our History
export const historyData: HistoryProps = {
  badge: "Our Progressive Journey",
  title: "Our History",
  subtitle: "Founded with a passion for early education in 2005, our kindergarten school boasts a rich history of empowering young learners to reach their potential through innovative teaching methods and a supportive learning environment",
  items: [
    {
      year: "2023",
      title: "Resilience and Future Horizons",
      icon: "/assets/icons/history-pattern.svg",
      description: "Adapting to new challenges, we remained committed to our mission of providing an exceptional early education. Looking ahead with optimism, we envision a future filled with boundless possibilities as we continue shaping the leaders and thinkers of tomorrow.",
    },
    {
      year: "2017",
      title: "Innovation and Technology",
      icon: "/assets/icons/history-pattern.svg",
      description: "Innovation became the driving force behind our kindergarten's progress from 2016 to 2020. Embracing the latest educational technologies, we crafted engaging and interactive learning experiences for our students.",
    },
    {
      year: "2012",
      title: "Expansion and Recognition",
      icon: "/assets/icons/history-pattern.svg",
      description: "These years marked as a period of expansion and recognition for our school. As we extended our facilities and enhanced our curriculum, we received accolades for our commitment to quality education and innovative teaching methodologies.",
    },
    {
      year: "2005",
      title: "Inception and Growth",
      icon: "/assets/icons/history-pattern.svg",
      description: "Established in 2005, our kindergarten school began its journey with a vision to provide a nurturing space for young minds to explore, learn, and grow. Over the next five years, we witnessed significant growth.",
    },
  ],
}

export const teamMembersData: TeamMembersProps = {
  badge: "Our Teachers With Experties",
  title: "Our Team Members",
  subtitle: "At Little Learners Academy, our teaching team is the heart of our educational journey. We take great pride in employing highly qualified and passionate educators who possess a deep understanding of early childhood development.",
  members: [
    {
      id: 1,
      name: "Ms. Sarah Anderson",
      image: "/assets/images/sarah.png",
      qualification: "Bachelor's Degree in Early Childhood Education",
      description: "Ms. Sarah is a passionate educator with over 10 years of experience in guiding young minds. Her warm and nurturing approach creates a welcoming classroom environment where children feel comfortable to explore and learn.",
    },
    {
      id: 2,
      name: "Mr. David Roberts",
      image: "/assets/images/david.png",
      qualification: "Master's Degree in Elementary Education",
      description: "With a strong background in elementary education, Mr. David brings a creative and interactive teaching style to his classroom. His enthusiasm for learning inspires students to ask questions and think critically.",
    },
    {
      id: 3,
      name: "Ms. Emily Hernandez",
      image: "/assets/images/emily.png",
      qualification: "Diploma in Child Psychology",
      description: "Ms. Emily's expertise in child psychology enables her to understand each child's unique needs and provide individualized support. Her caring nature fosters a strong sense of belonging and confidence in her students.",
    },
    {
      id: 4,
      name: "Mr. Michael Turner",
      image: "/assets/images/michael.png",
      qualification: "Bachelor's Degree in Physical Education",
      description: "Mr. Michael's passion for physical fitness and sports shines through in his energetic classes. He encourages students to stay active, promoting teamwork and a healthy lifestyle.",
    },
    {
      id: 5,
      name: "Ms. Jessica Lee",
      image: "/assets/images/jessica.png",
      qualification: "Master's Degree in Special Education",
      description: "Ms. Jessica's specialization in special education allows her to create an inclusive and supportive learning environment for all students. She is dedicated to helping every child reach their full potential.",
    },
    {
      id: 6,
      name: "Mr. William Parker",
      image: "/assets/images/william.png",
      qualification: "Bachelor's Degree in Fine Arts",
      description: "Mr. William's background in fine arts brings creativity and imagination to his classroom. Through art projects and activities, he nurtures the artistic expression and self-confidence of his students.",
    },
  ],
}