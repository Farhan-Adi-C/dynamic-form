import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function CreateForm() {
    const [inputDomain, setInputDomain] = useState([""]);
    const [name, setName] = useState("")
    const [slug,setSlug] = useState("")
    const [description,setDescription] = useState("")
    const [limit, setLimit] = useState(false);
    const navigate = useNavigate()


    const handleAddDomain = () => {
        setInputDomain([...inputDomain, ""]);
    };

    const handleChangeDomain = (index, value) => {
        const newDomains = [...inputDomain];
        newDomains[index] = value;
        setInputDomain(newDomains);
    };

    const handleRemoveDomain = (index) => {
        const newDomains = inputDomain.filter((_, i) => i !== index);
        setInputDomain(newDomains);
    };

    async function handleForm(e) {
        e.preventDefault()

        try {
            const response = await axios.post("http://localhost:8000/api/v1/forms", {
                name: name,
                slug: slug,
                description: description,
                allowed_domains: inputDomain,
                limit_one_response: limit
            }, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            })

            navigate("/form")
        } catch (error) {
            
        }
    }

 
    return (
        <>
            <div className="position-fixed bg-dark vh-100 text-white p-3" style={{ width: "250px", top: 0, left: 0 }}>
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

            <div style={{ marginLeft: "250px" }}>
                <nav className="navbar navbar-light bg-light px-3 position-fixed shadow-sm" style={{ top: 0, right: 0, left: "250px", height: "60px" }}>
                    <div className="navbar-brand">Forms</div>
                    <button className="btn btn-outline-primary">Logout</button>
                </nav>

                <div style={{ marginTop: "80px" }} className="container-fluid p-2 justify-content-center">
                    <div className="container ">
                        <h3>Create Form</h3>
                        <div className="card p-5 border-0 shadow-sm" style={{ width: "100%" }}>
                            <form onSubmit={handleForm} >
                                <div className="mb-3">
                                    <label htmlFor="" className="form-label">Name</label>
                                    <input onChange={(e) => setName(e.target.value)} type="text" className="form-control" />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="" className="form-label">Slug</label>
                                    <input onChange={(e) => setSlug(e.target.value)} type="text" className="form-control" />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="" className="form-label">Description</label>
                                    <textarea onChange={(e) => setDescription(e.target.value)} className="form-control" />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Allowed Domain</label>

                                    {inputDomain.map((domain, index) => (
                                        <div key={index} className="d-flex mb-2 gap-2">
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={domain}
                                                onChange={(e) =>
                                                    handleChangeDomain(index, e.target.value)
                                                }
                                            />

                                            {inputDomain.length > 1 && (
                                                <button
                                                    type="button"
                                                    className="btn btn-danger"
                                                    onClick={() => handleRemoveDomain(index)}
                                                >
                                                    X
                                                </button>
                                            )}
                                        </div>
                                    ))}

                                    <button
                                        type="button"
                                        className="btn btn-outline-primary btn-sm mt-2"
                                        onClick={handleAddDomain}
                                    >
                                        + Tambah Domain
                                    </button>
                                </div>
                                <div className="mb-3 form-check form-switch">
                                    <label htmlFor="" className="form-label">Limit One Response</label>
                                    <input onChange={(e) => e.target.checked ? setLimit(true) : setLimit(false)} type="checkbox" className="form-check-input" role="switch" />
                                </div>

                                <div>
                                    <button className="btn btn-primary">Submit</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}