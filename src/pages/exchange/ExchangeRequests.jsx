import { useState, useEffect } from "react";
import { getAllExchanges } from "../../services/exchangeService";
import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router"

function ExchangeRequests() {
    const { user } = useAuth()
    const [exchanges, setExchanges] = useState([])

    async function loadExchanges() {
        const response = await getAllExchanges()
        setExchanges(response)
    }

    useEffect(()=>{
        loadExchanges()
    },[])

  return (
    <div>
        <h1>All Exchanges</h1>

        {exchanges.map((oneExchange)=>
        <div key={oneExchange._id}>
            <h2>{oneExchange.requestedFurniture.title}</h2>
            <p>Offering: {oneExchange.offeredFurniture.title}</p>
            <p>{oneExchange.status}</p>
            <Link to={`/exchanges/${oneExchange._id}`}>See Details</Link>
        </div>
        )}
    </div>
  )
}

export default ExchangeRequests