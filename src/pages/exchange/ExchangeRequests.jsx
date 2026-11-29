import { useState, useEffect } from "react";
import { deleteExchange, getAllExchanges, updateExchange } from "../../services/exchangeService";
import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router"

function ExchangeRequests() {
    const { user } = useAuth()
    const [exchanges, setExchanges] = useState([])
    const [error, setError] = useState('')

    async function loadExchanges() {
        try{
            const response = await getAllExchanges()
            setExchanges(response)
        }
        catch(err){
            setError(err)
        }
    }

    useEffect(()=>{
        loadExchanges()
    },[])

    const handleRespond = async (id, status)=>{
        try{
            setError('')
            await updateExchange(id, {status})
            loadExchanges()
        }
        catch(err){
            setError(err)
        }
    }

    const handleDelete = async (id)=>{
        try{
            setError('')
            await deleteExchange(id)
            loadExchanges()
        }
        catch(err){
            setError(err)
        }
    }

    const incoming = exchanges.filter((oneExchange)=>oneExchange.receiver._id === user._id)
    const outgoing = exchanges.filter((oneExchange)=>oneExchange.sender._id === user._id)

  return (
    <div>
        <h1>All Exchanges</h1>
        {error && <p>{error}</p>}

        <h2>Incoming Requests</h2>
        {incoming.length === 0 && <p>No incoming requests.</p>}
        {incoming.map((oneExchange)=>
        <div key={oneExchange._id}>
            <h3>{oneExchange.requestedFurniture.title}</h3>
            <p>{oneExchange.sender.username} is offering: {oneExchange.offeredFurniture.title}</p>
            <p>{oneExchange.status}</p>
            <Link to={`/exchanges/${oneExchange._id}`}>See Details</Link>

            {oneExchange.status === 'pending' && (
                <>
                    <button onClick={()=>handleRespond(oneExchange._id, 'accepted')}>Accept</button>
                    <button onClick={()=>handleRespond(oneExchange._id, 'rejected')}>Reject</button>
                </>
            )}
        </div>
        )}

        <h2>My Requests</h2>
        {outgoing.length === 0 && <p>No outgoing requests.</p>}
        {outgoing.map((oneExchange)=>
        <div key={oneExchange._id}>
            <h3>{oneExchange.requestedFurniture.title}</h3>
            <p>Offering: {oneExchange.offeredFurniture.title}</p>
            <p>{oneExchange.status}</p>

            {oneExchange.receiver.phone && <p>Contact: {oneExchange.receiver.phone}</p>}

            <Link to={`/exchanges/${oneExchange._id}`}>See Details</Link>

            {oneExchange.status === 'pending' && (
                <button onClick={()=>handleDelete(oneExchange._id)}>Delete Request</button>
            )}
            {oneExchange.status === 'accepted' && (
                <button onClick={()=>handleRespond(oneExchange._id, 'completed')}>Mark as Received</button>
            )}
            
        </div>
        )}
    </div>
  )
}

export default ExchangeRequests