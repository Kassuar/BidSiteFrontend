import { useState } from "react";

import { useNavigate } from "react-router-dom";

import {createAuction} from "../../services/AuctionService";

function AuctionForm()
{
    const navigate = useNavigate();

    const [title, setTitle] = useState("");

    const [item, setItem] = useState("");

    const [price, setPrice] = useState("");

    const [endTime, setEndTime] = useState("");

    const [message, setMessage] = useState("");

    const saveAuction = async() =>
    {
        try
        {
            await createAuction({
                title,
                
                item,

                currentPrice:Number(price),

                endTime: endTime
            });

            navigate( "/auctions");
        }
        catch
        {
            setMessage( "Create failed" );
        }
    };

    return(

        <div className="login-page">

            <div className="form-container">

                <h1>Create Auction </h1>

                <input
                    placeholder="Title"

                    value={title}

                    onChange={(e)=>
                    setTitle(e.target.value)}
                />

                <input
                    placeholder="Item"

                    value={item}

                    onChange={(e)=>
                    setItem(e.target.value)}
                />

                <input
                    type="number"

                    placeholder="Price"

                    value={price}

                    onChange={(e)=>
                    setPrice(e.target.value)}
                />

                <input
                    type="datetime-local"

                    value={endTime}

                    onChange={(e)=>
                    setEndTime(e.target.value)}
                />

                <button onClick={saveAuction}>
                Create
                </button>

                <p>
                    {message}
                </p>

            </div>

        </div>

    );
}

export default AuctionForm;