import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import 'css-doodle';

function LoginPage() {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState(null);

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        try {
            await login(formData);
            navigate('/survey');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
        }
    };

    return (
        <div className="auth-wrapper">
            <css-doodle aria-hidden="true">
                {`
                :doodle {
                    @grid: 12 / 100vw 100vh;
                }
                background: hsl(@r(200,260), @r(40,70)%, @r(20,40)%);
                transform: scale(@r(.8,1.2));
                border-radius: @r(4px);
                margin: 1px;
                opacity: @r(.4,.9);
                animation: pulse @r(2s,5s) @r(5s,0s) infinite alternate;
                @keyframes pulse {
                    to {
                        transform: scale(@r(.5,1.5));
                        opacity: @r(.2,.8);
                    }
                }
                `}
            </css-doodle>
            
            <div className="auth-card">
                <h2>Welcome Back</h2>
                <p>Log in to continue your LifePulse journey.</p>
                {error && <div className="error-alert">{error}</div>}
                
                <form onSubmit={onSubmit}>
                    <div className="form-group">
                        <label>Email Address</label>
                        <input type="email" name="email" value={formData.email} onChange={onChange} required />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" name="password" value={formData.password} onChange={onChange} required />
                    </div>
                    <button type="submit" className="btn btn-primary btn-block">Log In</button>
                </form>
                
                <p className="mt-4 text-center">
                    New here? <Link to="/register">Create an account</Link>
                </p>
            </div>
        </div>
    );
}

export default LoginPage;
