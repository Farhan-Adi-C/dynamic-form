import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function AllResponsesPage() {
    const [responses, setResponses] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    async function getResponses() {
        try {
            const response = await axios.get("http://localhost:8000/api/v1/responses", {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });
            setResponses(response.data || []);
        } catch (error) {
            console.error("Gagal mengambil data responses:", error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getResponses();
    }, []);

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

            {/* Header */}
            <div className="bg-white py-4 border-bottom">
                <div className="container">
                    <h2 className="fw-bold mb-1">Semua Respons</h2>
                    <p className="text-muted mb-0">Daftar respons yang telah masuk dari berbagai formulir</p>
                </div>
            </div>

            {/* Daftar Responses */}
            <div className="container py-4">
                {loading ? (
                    <div className="text-center py-5">
                        <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                    </div>
                ) : responses.length === 0 ? (
                    <div className="text-center py-5">
                        <p className="text-muted mb-0">Belum ada respons masuk</p>
                    </div>
                ) : (
                    <div className="row">
                        <div className="col-12">
                            <div className="table-responsive">
                                <table className="table table-hover align-middle">
                                    <thead className="bg-light">
                                        <tr>
                                            <th>No</th>
                                            <th>Formulir</th>
                                            <th>Tanggal Respons</th>
                                            <th>Jumlah Jawaban</th>
                                            <th>Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {responses.map((response, index) => (
                                            <tr key={response.id}>
                                                <td>{index + 1}</td>
                                                <td>
                                                    <div>
                                                        <strong>{response.form?.name || 'Form tidak ditemukan'}</strong>
                                                        {response.form?.description && (
                                                            <>
                                                                <br />
                                                                <small className="text-muted">{response.form.description}</small>
                                                            </>
                                                        )}
                                                    </div>
                                                </td>
                                                <td>
                                                    {response.date ? (
                                                        new Date(response.date).toLocaleDateString('id-ID', {
                                                            day: 'numeric',
                                                            month: 'long',
                                                            year: 'numeric',
                                                            hour: '2-digit',
                                                            minute: '2-digit'
                                                        })
                                                    ) : (
                                                        <span className="text-muted">-</span>
                                                    )}
                                                </td>
                                                <td>
                                                    <span className="badge bg-secondary bg-opacity-10 text-secondary px-3 py-2">
                                                        {response.answer?.length || 0} jawaban
                                                    </span>
                                                </td>
                                                <td>
                                                    <Link 
                                                        to={`/responses/${response.id}`}
                                                        className="btn btn-sm btn-outline-primary"
                                                    >
                                                        Lihat Detail
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}