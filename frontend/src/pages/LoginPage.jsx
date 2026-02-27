import { useState } from "react"
import axios from 'axios'
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate()
    async function handleLogin(e) {
        e.preventDefault();
        try {
            const response = await axios.post("http://localhost:8000/api/v1/auth/login",  {
                email: email,
                password: password
            });

            localStorage.setItem("token", response.data.user.AccessToken)
            navigate("/")

        } catch (error) {
            
        }
    }

    return (
        <>
            <div className="container vh-100"  style={{display: "flex", alignItems: "center", justifyContent: "center", }}>
                <div className="card  p-3" style={{width: "600px"}}>
                    <h2 className="mb-4 text-center">Login Form</h2>
                    <form onSubmit={handleLogin}>

                   <div className="mb-3">
                     <label htmlFor="" className="form-label">Email</label>
                    <input onChange={(e) => setEmail(e.target.value)} type="email" className="form-control" />
                   </div>

                   <div className="mb-3">
                     <label htmlFor="" className="form-label">Password</label>
                    <input onChange={(e) => setPassword(e.target.value)} type="password" className="form-control" />
                   </div>

        <button type="submit" className="btn btn-primary ">Submit</button>
                    </form>
                </div>
            </div>
        </>
    )
}