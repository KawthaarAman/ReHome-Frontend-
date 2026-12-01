import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { getExchangeById } from "../../services/exchangeService";
import { useAuth } from "../../context/AuthContext"

function ExchangeDetails() {
    const {id} = useParams()
    const {user} = useAuth()
    const [exchange, setExchange] = useState(null)
    const [error, setError] = useState('')

    async function loadExchange() {
        try{
            const response = await getExchangeById(id)
            setExchange(response)
        }
        catch(err){
            setError(err)
        }
    }

    useEffect(()=>{
        loadExchange()
    },[id])

    if(error) return <p>{error}</p>
    if(!exchange) return <p>Loading...</p>

    const isRequester = user && exchange.sender._id === user._id

  return (
    <div>
        <Link to='/exchanges'>Back to Exchanges</Link>

        <h1>Exchange Details</h1>
        <p>Status: {exchange.status}</p>
        <p>Sent on: {new Date(exchange.createdAt).toLocaleDateString()}</p>

        <h2>Requested Furniture</h2>
        <img src={exchange.requestedFurniture.imageUrl} alt={exchange.requestedFurniture.title} width="200"/>
        <p>{exchange.requestedFurniture.title}</p>
        <p>Owner: {exchange.receiver.username}</p>

        <h2>Offered Furniture</h2>
        <img src={exchange.offeredFurniture.imageUrl} alt={exchange.offeredFurniture.title} width="200"/>
        <p>{exchange.offeredFurniture.title}</p>
        <p>Owner: {exchange.sender.username}</p>

        {exchange.message && (
            <>
                <h2>Message</h2>
                <p>{exchange.message}</p>
            </>
        )}

        {isRequester && exchange.receiver.phone && (
            <>
                <h2>Contact the Owner</h2>
                <p>Phone: {exchange.receiver.phone}</p>
            </>
        )}

        {isRequester && exchange.status === 'accepted' && !exchange.receiver.phone && (
            <p>The owner has not added a phone number yet.</p>
        )}
    </div>
  )
}

export default ExchangeDetails