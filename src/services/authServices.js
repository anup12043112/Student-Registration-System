// ServiceWorkerRegistration/authService.js 

const API_URL = import.meta.env.VITE_API_URL
export async function generateAccessToken(username, password) {
    try {
        const res = await fetch(`${API_URL}/api/login/`, {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify({
                username: username,
                password: password
            })
        })
        const result = await res.json()
        return result
    } catch (error) {
        return error
    }
}


export function saveAccessToken(token){
     localStorage.setItem("token", token)
}

export function getAccessToken(){
    return localStorage.getItem("token")
}
