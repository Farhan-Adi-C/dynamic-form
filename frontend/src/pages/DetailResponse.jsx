import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

export default function DetailResponsePage() {
    const [response, setResponse] = useState(null);
    const [loading, setLoading] = useState(true);
    const { id } = useParams();
    const navigate = useNavigate();

    async function getResponseDetail() {
        try {
            const response = await axios.get(`http://localhost:8000/api/v1/responses/${id}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });
            setResponse(response.data || null);
        } catch (error) {
            console.error("Gagal mengambil detail response:", error);
            alert("Gagal mengambil data response");
            navigate("/all-response");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getResponseDetail();
    }, [id]);

    // Fungsi untuk memformat jawaban berdasarkan tipe
    const formatAnswer = (answer) => {
        if (!answer) return "-";
        
        // Cek apakah answer adalah string yang mengandung koma
        if (typeof answer === 'string' && answer.includes(',')) {
            return answer.split(',').map((item, idx) => (
                <span key={idx} className="badge bg-light text-dark me-1 mb-1">
                    {item.trim()}
                </span>
            ));
        }
        return answer;
    };

    if (loading) {
        return (
            <>
                <nav className="navbar navbar-dark bg-dark">
                    <div className="container">
                        <span className="navbar-brand mb-0 h1">FormBuilder</span>
                    </div>
                </nav>
                <div className="container py-5 text-center">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            </>
        );
    }

    if (!response) {
        return (
            <>
                <nav className="navbar navbar-dark bg-dark">
                    <div className="container">
                        <Link to="/home" className="navbar-brand mb-0 h1">FormBuilder</Link>
                    </div>
                </nav>
                <div className="container py-5 text-center">
                    <p className="text-muted">Data response tidak ditemukan</p>
                    <button 
                        className="btn btn-primary mt-3"
                        onClick={() => navigate("/all-response")}
                    >
                        Kembali ke Daftar Respons
                    </button>
                </div>
            </>
        );
    }

    return (
        <>
            {/* Navbar hitam simple */}
            <nav className="navbar navbar-dark bg-dark">
                <div className="container">
                    <Link to="/home" className="navbar-brand mb-0 h1">FormBuilder</Link>
                    <div>
                        <Link to="/home" className="text-white me-3 text-decoration-none">Home</Link>
                        <Link to="/all-response" className="text-white me-3 text-decoration-none">Response</Link>
 
                    </div>
                </div>
            </nav>

            {/* Header */}
            <div className="bg-white py-4 border-bottom">
                <div className="container">
                    <Link to="/all-response" className="text-decoration-none text-secondary mb-2 d-inline-block">
                        ← Kembali ke Daftar Respons
                    </Link>
                    <h2 className="fw-bold mb-1">Detail Respons</h2>
                    <p className="text-muted mb-0">
                        Form: <strong>{response.form?.name || 'Tidak diketahui'}</strong>
                    </p>
                </div>
            </div>

            {/* Detail Response */}
            <div className="container py-4">
                <div className="row justify-content-center">
                    <div className="col-md-10">
                        {/* Info Umum */}
                        <div className="card border mb-4">
                            <div className="card-body">
                                <div className="row">
                                    <div className="col-md-6">
                                        <small className="text-muted d-block">ID Respons</small>
                                        <p className="fw-bold mb-3">#{response.id}</p>
                                        
                                        <small className="text-muted d-block">Formulir</small>
                                        <p className="mb-3">
                                            {response.form?.name || 'Tidak diketahui'}
                                            {response.form?.description && (
                                                <>
                                                    <br />
                                                    <small className="text-muted">{response.form.description}</small>
                                                </>
                                            )}
                                        </p>
                                    </div>
                                    <div className="col-md-6">
                                        <small className="text-muted d-block">Waktu Pengisian</small>
                                        <p className="fw-bold mb-3">
                                            {response.date ? (
                                                new Date(response.date).toLocaleDateString('id-ID', {
                                                    weekday: 'long',
                                                    day: 'numeric',
                                                    month: 'long',
                                                    year: 'numeric',
                                                    hour: '2-digit',
                                                    minute: '2-digit'
                                                })
                                            ) : (
                                                'Tidak diketahui'
                                            )}
                                        </p>
                                        
                                        <small className="text-muted d-block">ID Pengguna</small>
                                        <p className="mb-0">User #{response.user_id || '-'}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Daftar Jawaban */}
                        <div className="card border">
                            <div className="card-header bg-white py-3">
                                <h5 className="fw-bold mb-0">Jawaban Respons</h5>
                            </div>
                            <div className="card-body p-4">
                                {response.answer && response.answer.length > 0 ? (
                                    response.answer.map((ans, index) => (
                                        <div key={ans.id || index} className="mb-4 pb-3 border-bottom">
                                            <div className="d-flex mb-2">
                                                <span className="bg-secondary bg-opacity-10 text-secondary rounded-circle d-inline-flex justify-content-center align-items-center" 
                                                      style={{width: "24px", height: "24px", fontSize: "14px"}}>
                                                    {index + 1}
                                                </span>
                                                <div className="ms-2">
                                                    <div className="fw-bold">{ans.question.name}</div>
                                                    <div className="mt-2">
                                                        <span className="text-muted me-2">Jawaban:</span>
                                                        <span className="fw-normal">
                                                            {formatAnswer(ans.value)}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-muted text-center py-4 mb-0">
                                        Tidak ada jawaban untuk respons ini
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Tombol Aksi */}
                        <div className="d-flex gap-2 mt-4">
                            <button 
                                className="btn btn-outline-secondary px-4" 
                                onClick={() => navigate("/all-response")}
                            >
                                Kembali
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}