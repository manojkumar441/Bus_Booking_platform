
import React from 'react'
import { Link } from 'react-router-dom'
import './Wrapper.css'

const Wrapper = ({token, handleLogout, children}) => {

    const logout = () => {
        handleLogout()
    }

    return (
        <div className="wrapper-container">

            <nav className="wrapper-navbar">

                <div className="wrapper-logo">
                    <Link to="/" className="logo-link">
                        Bus Booking
                    </Link>
                </div>

                <div className="wrapper-auth">

                    {token ? (
                        <>
                            <Link to="/" className="nav-link">
                                Home
                            </Link>

                            <Link to="/my-bookings" className="nav-link">
                                My Bookings
                            </Link>

                            <button
                                className="logout-btn"
                                onClick={logout}
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <Link to="/login" className="login-link">
                            <button className="login-btn">
                                Login
                            </button>
                        </Link>
                    )}

                </div>

            </nav>

            <main className="wrapper-main">
                {children}
            </main>

        </div>
    )
}

export default Wrapper
