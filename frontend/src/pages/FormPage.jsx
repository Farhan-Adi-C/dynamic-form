import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function FormPage() {
    const [forms, setForms] = useState([]);
    

    async function getForms() {
        try {
             const response = await axios.get("http://localhost:8000/api/v1/forms", {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });

            setForms(response.data.forms)

        } catch (error) {
            
        }
    }


    useEffect(() => {
        getForms();
    })

    return(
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
                <div className="navbar-brand">Forms</div>
                <button className="btn btn-outline-primary">Logout</button>
            </nav>

            <div style={{marginTop: "80px"}} className="container-fluid p-2 justify-content-center">
                <div className="container ">
                    <h2 className=" ">List Forms</h2>
                    <div className="text-end mb-2"><Link to={"/form/create"} className="btn btn-primary">Create Forms</Link></div>
                    <table className="table table-striped ">
                        <thead className="table-dark">
                            <tr>
                                <th>No.</th>
                                <th>Name</th>
                                <th>Slug</th>
                                <th>Limit One Response</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {forms.map((form, index) => (

                            <tr key={index}>
                                <td>{index + 1}</td>
                                <td>{form.name}</td>
                               
                                <td>
                                   {form.slug}
                                </td>

                                 <td>
                                    {form.limit_one_response ? "Yes" : "No"}
                                </td>
                                <td>
                                    <Link to={`/form/add-question/${form.slug}`} className="btn btn-outline-primary">Add Question</Link>
                                </td>
                            </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
        </>
    )
}