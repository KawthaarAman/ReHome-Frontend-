import { useState, useEffect } from "react";
import { useNavigate } from 'react-router'
import { createExchange } from "../../services/exchangeService";
import { getAllFurniture } from "../../services/furniture";
import { useAuth } from "../../context/AuthContext"

function ExchangeRequestForm({furniture}) {
    const { user } = useAuth()
    const navigate = useNavigate()
    const [myFurniture, setMyFurniture] = useState([])
    const [offeredFurniture, setOfferedFurniture] = useState('')
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    async function loadFurniture() {
        try{
            const response = await getAllFurniture()
            const mine = response.filter((oneItem)=>String(oneItem.owner?._id??oneItem.owner) === String(user._id) && oneItem.status === 'Available')
            setMyFurniture(mine)
        }
        catch(err){
            setError(err)
        }
    }

    useEffect(()=>{
        if(user) loadFurniture()
    },[user])

    async function handleSubmit(event){
        event.preventDefault()
        setError('')
        setSuccess('')
      
        try{
            await createExchange({requestedFurniture: furniture._id, offeredFurniture, message})
            
            setSuccess('Exchange request sent')
            setOfferedFurniture('')
            setMessage('')

            navigate('/exchanges')
        }
        catch(err){
            setError(err)
        }
    }

    if(String(furniture.owner?._id ?? furniture.owner) === String(user._id)) return null
    if(furniture.status !== 'Available') return <p>This item is no longer available.</p>

  return (
    <div>
        <form onSubmit={handleSubmit}>
            <h3>Request an exchange</h3>

            {error && <p>{error}</p>}
            {success && <p>{success}</p>}

            {myFurniture.length === 0 ? (
                <p>You need an available furniture item to offer.</p>
            ):(
                <>
                    <label htmlFor="offeredFurniture">Choose what you want to offer</label>
                    <select 
                        name="offeredFurniture" 
                        id="offeredFurniture"
                        value={offeredFurniture}
                        onChange={(furniture) => setOfferedFurniture(furniture.target.value)}
                        required
                    >
                        <option value=''>Select furniture</option>
                        {myFurniture.map((oneItem)=>
                            <option value={oneItem._id} key={oneItem._id}>{oneItem.title}</option>
                        )}
                    </select>

                    <label htmlFor="message">Message (optional)</label>
                    <textarea 
                        name="message" 
                        id="message"
                        value={message}
                        onChange={(message) => setMessage(message.target.value)}
                    />

                    <button>Send Request</button>
                </>
            )    
            }
        </form>
    </div>
  )
}

export default ExchangeRequestForm