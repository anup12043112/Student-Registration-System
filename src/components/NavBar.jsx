// components/NavBar.jsx 

import { GraduationCap, UserRoundPlus } from "lucide-react"
import "../styles/navBar.css"

export default function NavBar({showLogin}) {
    return (
        <nav className="navBar displayFlex-navBar">
            <div className="navTitleBox displayFlex-navBar">
                <GraduationCap className="navTitleIcon" />
                <p className="navTitle">Student Registration System</p>
            </div>
            <div className="loginButtonBox displayFlex-navBar">
                <button className="loginButton displayFlex-navBar" onClick={showLogin}>
                    <UserRoundPlus className="loginButtonIcon" />
                    Admin Login
                </button>
            </div>
        </nav>
    )
}
