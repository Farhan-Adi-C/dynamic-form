import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

export default function AddQuestion() {
    const [name, setName] = useState("")
    const [choiceType, setChoiceType] = useState("");
    const [inputChoice, setInputChoice] = useState([""])
    const [isRequired, setIsRequired] = useState(false);
    const {slug} = useParams();
    const navigate= useNavigate()

    const addInputChoice = () => {
        setInputChoice([...inputChoice, ""])
    }

    const onChangeChoice = (value, index) => {
        let recentChoice = [...inputChoice];
        recentChoice[index] = value;
        setInputChoice(recentChoice)
    }

    const deleteChoice = (index) => {
        let newChoice = inputChoice.filter((_, i) => i !== index);
        setInputChoice(newChoice);
    }
 
    async function handleForm(e) {
        e.preventDefault()

        try {  
            const response = await axios.post(`http://localhost:8000/api/v1/forms/${slug}/questions`, {
                name: name,
                choice_type: choiceType,
                choice: inputChoice,
                is_required: isRequired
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
                        <div className="card p-5 border-0 shadow-sm" style={{ width: "100%" }}>
                            <h2>Add Question</h2>
                            <form onSubmit={handleForm}>
                                <div className="mb-3">
                                    <label htmlFor="" className="form-label">Name</label>
                                    <input onChange={(e) => setName(e.target.value)} type="text" className="form-control" />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="" className="form-label">Choice Type</label>
                                    <select onChange={(e) => setChoiceType(e.target.value)} className="form-control">
                                        <option value="short_answer">Short Answer</option>
                                        <option value="paragraph">Paragraph</option>
                                        <option value="date">Date</option>
                                        <option value="time">Time</option>
                                        <option value="multiple choice">Multiple Choice</option>
                                        <option value="dropdown">Dropdown</option>
                                        <option value="checkboxes">Checkboxes</option>
                                    </select>
                                </div>

                                {(choiceType == "multiple choice" || choiceType == "dropdown" || choiceType == "checkboxes") && (
                                    <div className="mb-4">
                                        {inputChoice.map((ch, index) => (
                                            <div className="mb-3" key={index}>
                                                <label htmlFor="" className="form-label">Choice {index + 1}</label>

                                                <div className="d-flex">

                                                    <input onChange={(e) => onChangeChoice(e.target.value, index)} type="text" className="form-control" value={ch} />
                                                    {inputChoice.length > 1 && (

                                                        <button onClick={() => deleteChoice(index)} className="btn btn-danger">X</button>
                                                    )}
                                                </div>
                                            </div>
                                        ))}

                                        <button type="button" onClick={() => addInputChoice()} className="btn btn-outline-primary btn-sm">Add Choice</button>
                                    </div>
                                )}

                                <div className="form-switch form-check">
                                    <label htmlFor="" className="form-label">Is Required</label>
                                    <input onChange={(e) => e.target.checked ? setIsRequired(true) : setIsRequired(false)} type="checkbox" name="" id="" className="form-check-input" />
                                </div>

                                <button className="btn btn-primary" type="submit">Submit</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}