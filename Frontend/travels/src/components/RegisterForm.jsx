
import { useState } from 'react';
import axios from 'axios';
import './RegisterForm.css';

const RegisterForm = () => {

    const [form, setForm] = useState({
        username: '',
        email: '',
        password: ''
    });

    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await axios.post(
                'http://127.0.0.1:8000/api/register/',
                form
            );

            setMessage('Registration successful!');
        } 
        catch (error) {
            setMessage(
                'Registration failed: ' +
                (error.response?.data?.username || error.message)
            );
        }
    };

    return (
        <div className="register-container">

            <form className="register-form" onSubmit={handleSubmit}>

                <h2 className="register-title">Create Account</h2>
                <p className="register-subtitle">
                    Register to get started
                </p>

                <div className="form-group">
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

                <div className="form-group">
                    <label>Email</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter email"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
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

                <button className="register-btn" type="submit">
                    Register
                </button>

                {message && (
                    <p className="register-message">{message}</p>
                )}

            </form>

        </div>
    );
};

export default RegisterForm;
