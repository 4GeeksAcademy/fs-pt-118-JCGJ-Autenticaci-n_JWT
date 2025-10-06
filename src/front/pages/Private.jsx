import { useEffect } from "react"
import userServices from "../services/userServices"
import { useNavigate } from "react-router-dom"
import useGlobalReducer from "../hooks/useGlobalReducer"

const Private = () => {
    const { store, dispatch } = useGlobalReducer();
    const navigate = useNavigate()
    useEffect(() => {
        userServices.private().then(data => {

            if (!data) navigate('/login')
            dispatch({
                type: "save_user",
                payload: data.data
            })
        })
    }, [])

    const handleLogout = () => {
        dispatch({ type: "user_logged_out" })
        navigate('/')
    }

    return (
        <>
            <div className="container d-flex flex-column justify-content-center align-items-center bg-light vh-100">
                <h1 className="">This is private!</h1>
                <h2>only for the eyes of {store.user?.user_name}</h2>
                <button className="btn btn-danger btn-lg" onClick={handleLogout}
                    style={{
                        borderRadius: "40px",
                        background: "linear-gradient(150deg, #fa1b1bff, #ff009dff)",
                        border: "none",
                        transition: "0.3s",
                    }}
                >
                    log out
                </button>
            </div>
        </>

    )

}

export default Private