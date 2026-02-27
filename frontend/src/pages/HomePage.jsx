import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function HomePage() {
    const [forms, setForms] = useState([])

    async function getForms() {
        try {
            const response = await axios.get("http://localhost:8000/api/v1/forms", {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            })

            setForms(response.data.forms)
        } catch (error) {
            
        }
    }

    useEffect(() => {
        getForms();
    }, [])

    return (
        <>
        {/* Navbar hitam simple */}
        <nav className="navbar navbar-dark bg-dark">
            <div className="container">
                <span className="navbar-brand mb-0 h1">FormBuilder</span>
                <div>
                    <Link to="/" className="text-white me-3 text-decoration-none">Dashboard</Link>
                    <Link to="/all-response" className="text-white text-decoration-none">Response</Link>
                </div>
            </div>
        </nav>

        {/* Header simple */}
        <div className="bg-white py-4 border-bottom">
            <div className="container">
                <h2 className="fw-bold mb-1">Daftar Formulir</h2>
                <p className="text-muted mb-0">Pilih formulir yang ingin Anda isi</p>
            </div>
        </div>

        {/* Daftar Form */}
        <div className="container py-4">
            {forms.length === 0 ? (
                <div className="text-center py-5">
                    <p className="text-muted mb-3">Belum ada formulir tersedia</p>
                    <Link to="/create-form" className="btn btn-primary">
                        Buat Form Baru
                    </Link>
                </div>
            ) : (
                <div className="row">
                    {forms.map((form, index) => (
                        <div key={index} className="col-md-4 mb-4">
                            <Link to={`/response/${form.slug}`} className="text-decoration-none">
                                <div className="card h-100 border">
                                    <div className="card-body">
                                        <h5 className="card-title text-dark mb-2">{form.name}</h5>
                                        <p className="card-text text-secondary small mb-2">
                                            {form.description || "Tidak ada deskripsi"}
                                        </p>
                                        <div className="d-flex justify-content-between align-items-center mt-3">
                                            <small className="text-muted">
                                                {new Date(form.created_at).toLocaleDateString('id-ID')}
                                            </small>
                                            <span className="badge bg-primary">Isi Form</span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            )}
        </div>
        </>
    )
}