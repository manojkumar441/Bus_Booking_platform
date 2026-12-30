
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './LoginForm.css';

const LoginForm = ({ onLogin }) => {

    const [form, setForm] = useState({
        username: '',
        password: ''
    });

    const [message, setMessage] = useState('');
    const navigate = useNavigate()

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                'http://localhost:8000/api/login/',
                form
            );

            setMessage('Login Successful!');

            if (onLogin) {
                onLogin(response.data.token, response.data.user_id);
            }
            navigate('/')

        } catch (error) {
            console.log(error.response?.data || error.message);
            setMessage('Login Failed. Check your username and password.');
        }
    };

    return (
        <div className="login-container">

            <form className="login-form" onSubmit={handleSubmit}>

                <h2 className="login-title">Welcome Back</h2>

                <p className="login-subtitle">
                    Login to your account
                </p>

                <div className="login-group">
                    <label>Username</label>

                    <input
                        type="text"
                        name="username"
                        placeholder="Enter username"
                        value={form.username}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="login-group">
                    <label>Password</label>

                    <input
                        type="password"
                        name="password"
                        placeholder="Enter password"
                        value={form.password}
                        onChange={handleChange}
                        required
                    />
                </div>

                <button className="login-btn" type="submit">
                    Login
                </button>

                {message && (
                    <p className="login-message">{message}</p>
                )}

            </form>

        </div>
    );
};

export default LoginForm;
