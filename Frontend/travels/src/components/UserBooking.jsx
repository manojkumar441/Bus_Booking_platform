
import axios from 'axios'
import { useState, useEffect } from 'react'
import './UserBooking.css'

const UserBookings = ({token, userId}) => {
    const [bookings, setBookings] = useState([])
    const [bookingError, setBookingError] = useState(null)

    useEffect(()=>{
        const fetchBookings = async()=>{
            if(!token || !userId){
                return
            }
            try {
                const response = await axios.get(`http://localhost:8000/api/user/${userId}/bookings/`,
                    {
                        headers:{
                            Authorization : `Token ${token}`
                        }
                    }
                )
                console.log("Booking data = ", response.data)
                setBookings(response.data)
                console.log("checking for user bookings =", response.data)

            } catch (error) {
                console.log("fetching details failed", error)
                setBookingError(
                    error.response?.data?.message
                )
            }
        }
        fetchBookings()
    }, [userId, token])
        
    return (
        <div className="bookings-page">

            <h1 className="bookings-title">My Bookings</h1>

            {bookingError && (
                <p className="booking-error">{bookingError}</p>
            )}

            <div className="bookings-list">
                {bookings.map((item)=>{
                    return(
                        <div className="booking-card" key={item.id}>
                            <p className="booking-detail">
                                <strong>User:</strong> {item.user}
                            </p>

                            <p className="booking-detail">
                                <strong>Bus:</strong> {item.bus}
                            </p>

                            <p className="booking-detail">
                                <strong>Seat:</strong> {item.seat}
                            </p>

                            <p className="booking-time">
                                <strong>Booking Time:</strong> {item.booking_time}
                            </p>
                        </div>
                    )
                })}
            </div>

        </div>
    )
}

export default UserBookings
