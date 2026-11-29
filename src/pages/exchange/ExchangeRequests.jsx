import { useState, useEffect } from "react";
import { deleteExchange, getAllExchanges, updateExchange } from "../../services/exchangeService";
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

    const handleRespond = async (id, status)=>{
        await updateExchange(id, {status})
        loadExchanges()
    }

  return (
    <div>
        <h1>All Exchanges</h1>

        {exchanges.map((oneExchange)=>
        <div key={oneExchange._id}>
            <h2>{oneExchange.requestedFurniture.title}</h2>
            <p>Offering: {oneExchange.offeredFurniture.title}</p>
            <p>{oneExchange.status}</p>
            <Link to={`/exchanges/${oneExchange._id}`}>See Details</Link>
            <button onClick={handleRespond('accepted')}>Accept</button>
            <button onClick={handleRespond('rejected')}>Reject</button>
        </div>
        )}
    </div>
  )
}

export default ExchangeRequests