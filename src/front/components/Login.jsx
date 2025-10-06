import { useEffect, useState } from "react"
import userServices from "../services/userServices"
import userGlobalreducer from "../hooks/useGlobalReducer"
import { useNavigate } from "react-router-dom";

const Login = () => {
    const navigate = useNavigate()
    const { store, dispatch } = userGlobalreducer()
    const [formData, setFormData] = useState({
        user_name: '',
        email: '',
        password: ''
    })

    useEffect(()=> {
        if(store.auth) navigate('/private')
    })

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        userServices.login(formData).then(data => {
            console.log(data)
            if (data.success) {
                localStorage.setItem("token", data.token)
                dispatch({ type: "user_loggend_in" })
                navigate('/private')
            }
        })
    }

    return (

        <div className="d-flex justify-content-center align-items-center vh-75 bg-light">
            <div className="card shadow-lg p-4" style={{ width: "380px", borderRadius: "20px" }}>
                <h3 className="text-center mb-4 fw-bold text-primary">Iniciar Sesión</h3>

                <form onSubmit={handleSubmit}>
                    {/* user_name */}
                    <div className="mb-3">
                        <label className="form-label">Nombre de usuario</label>
                        <input
                            type="text"
                            className="form-control"
                            name="user_name"
                            value={formData.user_name}
                            onChange={handleChange}
                            placeholder="Tu nombre de usuario"
                            required
                        />
                    </div>

                    {/* Email */}
                    <div className="mb-3">
                        <label className="form-label">Correo electrónico</label>
                        <input
                            type="email"
                            className="form-control"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="ejemplo@correo.com"
                            required
                        />
                    </div>

                    {/* Password */}
                    <div className="mb-3">
                        <label className="form-label">Contraseña</label>
                        <input
                            type="password"
                            className="form-control"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    {/* Submit button */}
                    <div className="d-grid">
                        <button
                            type="submit"
                            className="btn btn-primary btn-lg"
                            style={{
                                borderRadius: "30px",
                                background: "linear-gradient(135deg, #007bff, #00d4ff)",
                                border: "none",
                                transition: "0.3s",
                            }}
                        >
                            🚀 Entrar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Login