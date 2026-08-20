// components/Login.jsx 

import { useState } from "react"
import {LogIn} from "lucide-react"
import "../styles/login.css"
import { generateAccessToken, getAccessToken, saveAccessToken } from "../services/authServices"
import {useNavigate} from 'react-router-dom'


const API_URL = import.meta.env.VITE_API_URL
export default function Login() {
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    
    const navigate = useNavigate()
    async function handleSubmit() {
        const token = getAccessToken()
        if (token){
            const loginNow = await fetch(`${API_URL}/api/form/`, {
                headers: {
                    "Authorization": `Token ${token}`
                }
            })
            const res = await loginNow.json()
            navigate('/dashboard')
            
        } else {
            const getToken = await generateAccessToken(username, password)
            if (getToken.token){
                saveAccessToken(getToken.token)
            }
            handleSubmit()
        }
    }
    return (
        <form className="loginBox fb-lg">

            <div className="loginHead fb-lg">
                <p className="loginTitle">Adminstrator Login</p>
            </div>

            <div className="loginBody fb-lg">
                <div className="loginElement fb-lg">
                    <p className="labelLogin">Username</p>
                    <input 
                    name="username" 
                    onChange={(e) => setUsername(e.target.value)} 
                    required
                    type="text"
                    className="loginInput"
                    placeholder="Username or Email"
                    />
                </div>

                <div className="loginElement fb-lg">
                    <p className="labelLogin">Password</p>
                    <input 
                    name="password" 
                    onChange={(e) => setPassword(e.target.value)} 
                    required
                    type="password"
                    className="loginInput"
                    placeholder="Password"
                    />
                </div>
            </div>

            <div className="loginSubmit fb-lg">
                <button className="loginBTN fb-lg" onClick={handleSubmit} type="button">
                    Login
                    <LogIn className="loginIcon"/>
                </button>
            </div>
        </form>
    )
}