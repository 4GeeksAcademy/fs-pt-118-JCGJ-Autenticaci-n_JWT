import { useEffect, useState } from "react"
import userServices from "../services/userServices";
import { useNavigate } from "react-router-dom";
import userGlobalreducer from "../hooks/useGlobalReducer"

const Register = () => {

    const { store, dispatch } = userGlobalreducer();
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        user_name: "",
        email: "",
        password: "",
        is_active: true
    })

    const handleChange = e => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        })
    }

    useEffect(() => {
        if (store.auth) navigate('/private')
    })

    const handleSubmit = e => {
        e.preventDefault();
        userServices.register(formData).then(data => {
            if (data.success) {
                navigate('/login')
            }
        }
        )
    }

    return (
        <div className="">
            <div className="card shadow-lg p-4" style={{ width: "400px", borderRadius: "20px" }}>
                <h3 className="text-center mb-4 fw-bold text-success">Crear Cuenta</h3>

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

                    {/* is_active 
                    <div className="form-check mb-4">
                        <input
                            type="checkbox"
                            className="form-check-input"
                            name="is_active"
                            id="isActive"
                            checked={formData.is_active}
                            onChange={handleChange}
                        />
                        <label className="form-check-label" htmlFor="isActive">
                            ¿Cuenta activa?
                        </label>
                    </div */}

                    {/* Submit button */}
                    <div className="d-grid">
                        <button
                            type="submit"
                            className="btn btn-success btn-lg"
                            style={{
                                borderRadius: "30px",
                                background: "linear-gradient(135deg, #28a745, #00c851)",
                                border: "none",
                                transition: "0.3s",
                            }}
                        >
                            ✨ Registrarse
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Register