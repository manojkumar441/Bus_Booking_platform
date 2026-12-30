
import axios from 'axios'
import React, {useState, useEffect} from 'react'
import { useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import './BusSeats.css'

const BusSeats = ({token}) => {
    const [bus, setBus] = useState(null)
    const [seats, setSeats] = useState([])

    const { busId } = useParams()
    const navigate = useNavigate()

    console.log('Checking bus id number=', busId)

    useEffect(()=>{
        const fetchBusDetails = async()=>{
            try {
                const response = await axios(`http://localhost:8000/api/buses/${busId}`)
                setBus(response.data)
                setSeats(response.data.seats || [])
            } catch (error) {
                console.log('Error in fetching details', error)
            }
        }
        fetchBusDetails()
    }, [busId])

    const handleBook = async(seatId)=>{
        if(!token){
            alert("Please login for booking a seat")
            navigate('/login')
            return;
        }
        try {
            const response = await axios.post("http://localhost:8000/api/booking/",
                {seat:seatId},
                {
                    headers:{
                        Authorization: `Token ${token}`
                    }
                }
            )
            alert("Booking Successful")
            setSeats((prevSeats) => 
                prevSeats.map((seat) =>
                  seat.id === seatId ? { ...seat, is_booked: true } : seat
                )
              );
        } catch (error) {
            alert(error.response?.data?.error ||"Booking failed")
        }
    }

    return (
        <div className="seat-page">

            {bus && (
                <div className="bus-info-card">
                    <h2 className="bus-name">{bus.bus_name}</h2>
                    <div className="bus-number">{bus.number}</div>
                    <div className="bus-origin">{bus.origin}</div>
                    <div className="bus-destination">{bus.destination}</div>
                    <div className="bus-start-time">{bus.start_time}</div>
                    <div className="bus-reach-time">{bus.reach_time}</div>
                </div>
            )}

            <div className="seat-card">
                <h2 className="seat-heading">Select Your Seats</h2>

                <div className="seat-grid">
                    {seats.map((seat)=>{ 
                        return(
                            <div className="seat-item" key={seat.id}>
                                <button
                                    className={`seat-button ${seat.is_booked ? 'booked-seat' : 'available-seat'}`}
                                    onClick={()=>handleBook(seat.id)}
                                >
                                    Seat Number {seat.seat_number}
                                </button>
                            </div>
                        )
                    })}
                </div>
            </div>

        </div>
    )
}

export default BusSeats