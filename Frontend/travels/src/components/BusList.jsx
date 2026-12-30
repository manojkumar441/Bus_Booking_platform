
import React, {useState, useEffect} from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import './BusList.css'

const BusList = () => {
    const [buses, setBuses] = useState([])

    const navigate = useNavigate()

    useEffect(()=>{
        const fetchBuses = async()=>{
            try {
                const response = await axios.get("http://localhost:8000/api/buses/")
                setBuses(response.data)
            } catch (error) {
                console.log('error in fetching buses', error)
            }
        }
        fetchBuses()
    }, [])

    const handleViewSeats=(id)=>{
        navigate(`/bus/${id}`)
    }

    return (
        <div className="bus-page">

            <h1 className="page-title">Available Buses</h1>

            <div className="bus-list">
                {buses.map((item)=>{
                    return(
                        <div className="bus-card" key={item.id}>

                            <h2 className="bus-name">{item.bus_name}</h2>

                            <div className="bus-details">
                                <p className="bus-number">
                                    <strong>Bus Number:</strong> {item.number}
                                </p>

                                <p className="bus-origin">
                                    <strong>Origin:</strong> {item.origin}
                                </p>

                                <p className="bus-destination">
                                    <strong>Destination:</strong> {item.destination}
                                </p>

                                <p className="bus-start-time">
                                    <strong>Start Time:</strong> {item.start_time}
                                </p>

                                <p className="bus-reach-time">
                                    <strong>Reach Time:</strong> {item.reach_time}
                                </p>
                            </div>

                            <button
                                className="view-seats-btn"
                                onClick={()=>handleViewSeats(item.id)}
                            >
                                View Seats
                            </button>

                        </div>
                    )
                })}
            </div>

        </div>
    )
}

export default BusList
