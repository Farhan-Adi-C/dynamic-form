import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";

export default function ResponsePage() {
    const [form, setForm] = useState({})
    const [answer, setAnswer] = useState([]);
    const { slug } = useParams()
    const navigate = useNavigate()

    async function getForm() {
        try {
            const response = await axios.get(`http://localhost:8000/api/v1/forms/${slug}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            })

            setForm(response.data.form)
        } catch (error) {
            if (error.status == 403) {
                alert("your domain is not allowed")
                navigate("/home")
            }
        }
    }

    async function handleForm(e) {
        e.preventDefault();

        try {
            await axios.post(`http://localhost:8000/api/v1/forms/${slug}/responses`, {
                answers: answer
            }, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            })
            alert("Respons berhasil dikirim!")
            navigate("/home")
        } catch (error) {
            alert(error.response?.data?.message || "Terjadi kesalahan");
        }
    }

    async function handleChange(questionId, value, type) {
        let prevData = [...answer];
        let findIndex = prevData.findIndex(prev => prev.question_id === questionId);

        if (type == "checkboxes" || type == "multiple choice") {
            if (findIndex == -1) {
                if (value.checked) {
                    prevData.push({
                        question_id: questionId,
                        answer: [value.value]
                    })
                    setAnswer(prevData);
                }
            } else {
                let prevAnswerArray = prevData[findIndex].answer
                if (value.checked) {
                    prevAnswerArray.push(value.value)
                    prevData[findIndex].answer = prevAnswerArray;
                    setAnswer(prevData)
                } else {
                    let newAnswerArray = prevAnswerArray.filter(data => data !== value.value);
                    prevData[findIndex].answer = newAnswerArray;
                    setAnswer(prevData)
                }
            }
        }

        if (type == "dropdown" || type == "paragraph" || type == "short_answer" || type == "date" || type == "time") {
            if (findIndex === -1) {
                prevData.push({
                    question_id: questionId,
                    answer: value
                })
                setAnswer(prevData)
            } else {
                prevData[findIndex].answer = value;
                setAnswer(prevData)
            }
        }
    }

    useEffect(() => {
        getForm()
    }, [])

    return (
        <>
            {/* Navbar hitam simple */}
            <nav className="navbar navbar-dark bg-dark">
                <div className="container">
                    <Link to="/home" className="navbar-brand mb-0 h1">FormBuilder</Link>
                    <div>
                        <Link to="/home" className="text-white me-3 text-decoration-none">Home</Link>
                        <Link to="/all-response" className="text-white text-decoration-none">Response</Link>
                    </div>
                </div>
            </nav>

            {/* Header form */}
            <div className="bg-white py-4 border-bottom">
                <div className="container">
                    <Link to="/home" className="text-decoration-none text-secondary mb-2 d-inline-block">
                        ← Kembali ke Daftar Form
                    </Link>
                    <h2 className="fw-bold mb-1">{form.name}</h2>
                    <p className="text-muted mb-0">{form.description || "Isi formulir berikut dengan lengkap"}</p>
                </div>
            </div>

            {/* Form */}
            <div className="container py-4">
                <div className="row justify-content-center">
                    <div className="col-md-8">
                        <div className="card border">
                            <div className="card-body p-4">
                                <form onSubmit={handleForm}>
                                    {form.question?.map((ques, index) => (
                                        <div key={index} className="mb-4 pb-3 border-bottom">
                                            <div className="d-flex mb-2">
                                                <span className="bg-secondary bg-opacity-10 text-secondary rounded-circle d-inline-flex justify-content-center align-items-center"
                                                    style={{ width: "24px", height: "24px", fontSize: "14px" }}>
                                                    {index + 1}
                                                </span>
                                                <label className="fw-bold ms-2">
                                                    {ques.name}
                                                    {ques.is_required == 1 && <span className="text-danger ms-1">*</span>}
                                                </label>
                                            </div>

                                            {ques.choice_type == "paragraph" && (
                                                <div className="mb-2">
                                                    <textarea
                                                        onChange={(e) => handleChange(ques.id, e.target.value, "paragraph")}
                                                        className="form-control"
                                                        rows="4"
                                                        placeholder="Jawaban Anda..."
                                                        required={ques.is_required}
                                                    ></textarea>
                                                </div>
                                            )}

                                            {ques.choice_type == "short_answer" && (
                                                <div className="mb-2">
                                                    <input
                                                        onChange={(e) => handleChange(ques.id, e.target.value, "short_answer")}
                                                        type="text"
                                                        className="form-control"
                                                        placeholder="Jawaban Anda..."
                                                        required={ques.is_required}
                                                    ></input>
                                                </div>
                                            )}

                                            {ques.choice_type == "date" && (
                                                <div className="mb-2">
                                                    <input
                                                        onChange={(e) => handleChange(ques.id, e.target.value, "date")}
                                                        type="date"
                                                        className="form-control"
                                                        required={ques.is_required}
                                                    ></input>
                                                </div>
                                            )}

                                            {ques.choice_type == "time" && (
                                                <div className="mb-2">
                                                    <input
                                                        onChange={(e) => handleChange(ques.id, e.target.value, "time")}
                                                        type="time"
                                                        className="form-control"
                                                        required={ques.is_required}

                                                    ></input>
                                                </div>
                                            )}

                                            {ques.choice_type == "checkboxes" && (
                                                <div className="mb-2">
                                                    {ques.choice.split(",").map((choice, idx) => (
                                                        <div key={idx} className="form-check mb-2">
                                                            <input
                                                                onChange={(e) => handleChange(ques.id, e.target, "checkboxes")}
                                                                value={choice}
                                                                type="checkbox"
                                                                className="form-check-input"
                                                                id={`check-${ques.id}-${idx}`}
                                                            />
                                                            <label className="form-check-label" htmlFor={`check-${ques.id}-${idx}`}>
                                                                {choice}
                                                            </label>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}

                                            {ques.choice_type == "multiple choice" && (
                                                <div className="mb-2">
                                                    {ques.choice.split(",").map((choice, idx) => (
                                                        <div key={idx} className="form-check mb-2">
                                                            <input
                                                                onChange={(e) => handleChange(ques.id, e.target, "multiple choice")}
                                                                value={choice}
                                                                type="radio"
                                                                className="form-check-input"
                                                                name={`radio-${ques.id}`}
                                                                id={`radio-${ques.id}-${idx}`}
                                                            />
                                                            <label className="form-check-label" htmlFor={`radio-${ques.id}-${idx}`}>
                                                                {choice}
                                                            </label>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}

                                            {ques.choice_type == "dropdown" && (
                                                <div className="mb-2">
                                                    <select
                                                        defaultValue={""}
                                                        onChange={(e) => handleChange(ques.id, e.target.value, "dropdown")}
                                                        className="form-select"
                                                    >
                                                        <option value="" disabled>Pilih {ques.name}</option>
                                                        {ques.choice.split(",").map((choice, idx) => (
                                                            <option key={idx} value={choice}>{choice}</option>
                                                        ))}
                                                    </select>
                                                </div>
                                            )}


                                        </div>
                                    ))}

                                    {form.question?.length > 0 && (
                                        <div className="d-flex gap-2 mt-4">
                                            <button type="submit" className="btn btn-primary px-4">
                                                Kirim Respons
                                            </button>
                                            <button type="button" className="btn btn-outline-secondary px-4" onClick={() => navigate("/home")}>
                                                Batal
                                            </button>
                                        </div>
                                    )}
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}