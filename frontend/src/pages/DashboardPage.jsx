import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router";

export default function DashboardPage() {
    const [form, setForm] = useState([]);

    async function getForm() {
        try {
            const response = await axios.get("http://localhost:8000/api/v1/forms", {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });

            setForm(response.data.forms)
        } catch (error) {
            
        }
    }

    useEffect(() => {
        getForm();
    })

    return (
        <>
        <div className="position-fixed bg-dark vh-100 text-white p-3" style={{width: "250px", top:0, left: 0}}>
            <h4 className="text-center">Dashboard Page</h4>
            <hr />

            <ul className="row nav text-white">
                <li className="nav-item">
                    <Link to={"/"} className="nav-link text-white">Dashboard</Link>
                </li>
                <li className="nav-item">
                    <Link to={"/form"} className="nav-link text-white">Forms</Link>
                </li>
                <li className="nav-item">
                    <Link className="nav-link text-white">Coba</Link>
                </li>
            </ul>
        </div>


        <div style={{marginLeft: "250px"}}>
            <nav className="navbar navbar-light bg-light px-3 position-fixed shadow-sm" style={{  top: 0, right: 0, left: "250px", height: "60px"}}>
                <div className="navbar-brand">Dashboard</div>
                <button className="btn btn-outline-primary">Logout</button>
            </nav>

            <div style={{marginTop: "80px"}} className="container-fluid p-2">
                <div className="container row gap-5">
                    <div className="card col-md-3 p-3">
                        <h6>Your Form</h6>
                        <h3>{form.length}</h3>

                    </div>
                    <div className="card col-md-3 p-3">
                       <h6>Total User</h6>
                        <h3>10</h3>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}