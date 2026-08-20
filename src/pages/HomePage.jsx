// pages/HomePage.jsx 

import NavBar from "../components/NavBar";
import RegForm from "./RegForm";
import "../styles/homePage.css"
import logo1 from "../assets/logo1.webp"
import { useState } from "react";
import { UserRoundPlus, ShieldCheck, ReceiptText, LockKeyhole, Headset } from "lucide-react"
import Login from "../components/Login";


export default function HomePage() {
    const [showForm, setShowForm] = useState(false)
    const [isClosing, setIsClosing] = useState(false)
    const [showLogin, setShowLogin] = useState(false)

    function openForm() {
        setShowForm(true)
    }
    
    function closeForm(){
        setIsClosing(true)

        setTimeout(()=>{
            setShowForm(false)
            setIsClosing(false)
        }, 300)
    }

    return (
        <main className="homePage flexBox-homePage">

            <NavBar showLogin={()=> setShowLogin(true)}/>

            <section className="pageBody flexBox-homePage">
                <section className="introPage flexBox-homePage">
                    <div className="leftHalf flexBox-homePage">
                        <p className="welcomeMSg">Welcome to Student Registration</p>
                        <p className="description">Fill out the registration form and submit your details to get started</p>
                        <button className="getStartedBTN flexBox-homePage" onClick={openForm}>
                            <UserRoundPlus className="getStartedBTNIcon" />
                            Register Now
                        </button>
                    </div>
                    <div className="rightHalf flexBox-homePage">
                        <img
                            src={logo1}
                            className="logoImg"
                        />
                    </div>
                </section>

                <section className="infoPage flexBox-homePage">
                    <div className="infoPart flexBox-homePage">

                        <div className="info flexBox-homePage">
                            <div className="icon flexBox-homePage">
                                <ShieldCheck className="icon1" />
                            </div>
                            <div className="text flexBox-homePage">
                                <p className="infoHead">Easy Registration</p>
                                <p className="infoDesc">Simple and secure registration process.</p>
                            </div>
                        </div>

                        <div className="info flexBox-homePage">
                            <div className="icon flexBox-homePage">
                                <ReceiptText className="icon2" />
                            </div>
                            <div className="text flexBox-homePage">
                                <p className="infoHead">Fast Processing</p>
                                <p className="infoDesc">Get your application processed quickly.</p>
                            </div>
                        </div>
                    </div>

                    <div className="infoPart flexBox-homePage">

                        <div className="info flexBox-homePage">
                            <div className="icon flexBox-homePage">
                                <LockKeyhole className="icon3" />
                            </div>
                            <div className="text flexBox-homePage">
                                <p className="infoHead">Safe and Secure</p>
                                <p className="infoDesc">Your data is protected and kept safe.</p>
                            </div>
                        </div>

                        <div className="info flexBox-homePage">
                            <div className="icon flexBox-homePage">
                                <Headset className="icon4" />
                            </div>
                            <div className="text flexBox-homePage">
                                <p className="infoHead">24/7 support</p>
                                <p className="infoDesc">We're here to help you anytime.</p>
                            </div>
                        </div>

                    </div>
                </section>
            </section>
            {
                showForm && (
                    <section className={`formOverlay flexBox-homePage ${isClosing ? "closing" : ""}`}>
                        <RegForm onClose={closeForm} isClosing={isClosing}/>
                    </section>
                )
            }
            {
                showLogin && (
                    <section className="loginOverlay flexBox-homePage">
                        <Login/>
                    </section>
                )
            }
        </main>
    )
}