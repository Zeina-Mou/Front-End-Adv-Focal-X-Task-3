import { createBrowserRouter } from "react-router-dom"
import Home from "../pages/Home/Home"
import About from "../pages/About/About"
import Academics from "../pages/Academics/Academics"
import Admision from "../pages/Admission/Admission"
import StudentLife from "../pages/StudentLife/StudentLife"
import ContactUs from "../pages/ContactUs/ContactUs"

const router = createBrowserRouter([
    {
        path: "/",
        element: <Home />,
    },
    {
        path: "/about",
        element: <About />,
    },
    {
        path: "/academics",
        element: <Academics />,
    },
    {
        path: "/admissions",
        element: <Admision />,
    },
    {
        path: "/student-life",
        element: <StudentLife />,
    },
    {
        path: "/contact",
        element: <ContactUs />,
    },
])

export default router