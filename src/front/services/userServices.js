const userServices = {}
const url = import.meta.env.VITE_BACKEND_URL 

userServices.getUsers = async () => {
    try {
        const resp = await fetch(`${url}/api//users`)
        if (!resp.ok) throw new Error("Error fetching users")
        const data = await resp.json()
        return data
    } catch (error) {
        console.log(error)
    }
}
userServices.getUsersById = async (id) => {
    try {
        const resp = await fetch(`${url}/api//users/${id}`)
        if (!resp.ok) throw new Error("Error fetching user by ID")
        const data = await resp.json()
        return data
    } catch (error) {
        console.log(error)
    }
}
userServices.register = async (formData) => {
    try {
        const resp = await fetch(`${url}/api/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        })
        if (!resp.ok) throw new Error("Error registering user")
        const data = await resp.json()
        console.log("----------->",data)
        return data
    } catch (error) {
        console.log(error)
    }
}
userServices.login = async (formData) => {
    try {
        const resp = await fetch(`${url}/api/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        })
        if (!resp.ok) throw new Error("Error logging in")
        const data = await resp.json()
        return data
    } catch (error) {
        console.log(error)
    }
}
userServices.private = async () => {
    try {
        const resp = await fetch(`${url}/api/private`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            }
        })
        if (!resp.ok) throw new Error("Error accessing private route")
        const data = await resp.json()
        return data
    } catch (error) {
        console.log(error)
    }
}


export default userServices