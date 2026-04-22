import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import 'css-doodle';

function RegisterPage() {
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState(null);

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        try {
            await register(formData);
            navigate('/survey');
        } catch (err) {
            setError(err.response?.data?.message || err.response?.data?.errors?.[0]?.msg || 'Registration failed');
        }
    };

    return (
        <div className="auth-wrapper">
            <css-doodle aria-hidden="true">
                {`
                :doodle {
                    @grid: 10 / 100vw 100vh;
                    overflow: hidden;
                }
                @shape: blob;
                background: hsla(@r(120,180), 60%, 50%, @r(.2,.8));
                transform: scale(@r(.5,1.5)) rotate(@r(360deg));
                border-radius: @r(30%, 50%);
                animation: flow @r(10s,20s) infinite linear alternate;
                
                @keyframes flow {
                    0% { transform: translate(0,0) scale(1) rotate(0); }
                    100% { transform: translate(@r(-20vw, 20vw), @r(-20vh, 20vh)) scale(@r(.8, 1.2)) rotate(@r(90deg, 180deg)); }
                }
                `}
            </css-doodle>
            
            <div className="auth-card">
                <h2>Join LifePulse</h2>
                <p>Register to begin exploring your 6 life aspects.</p>
                {error && <div className="error-alert">{error}</div>}
                
                <form onSubmit={onSubmit}>
                    <div className="form-group">
                        <label>Full Name</label>
                        <input type="text" name="name" value={formData.name} onChange={onChange} required />
                    </div>
                    <div className="form-group">
                        <label>Email Address</label>
                        <input type="email" name="email" value={formData.email} onChange={onChange} required />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" name="password" value={formData.password} onChange={onChange} minLength="8" required />
                    </div>
                    <button type="submit" className="btn btn-primary btn-block">Sign Up</button>
                </form>
                
                <p className="mt-4 text-center">
                    Already have an account? <Link to="/login">Log in</Link>
                </p>
            </div>
        </div>
    );
}

export default RegisterPage;
