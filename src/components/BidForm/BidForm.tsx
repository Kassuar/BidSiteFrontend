import {useState} from "react";

import {createBid} from "../../services/BidService";


function BidForm(
{
auctionId
}:

{
auctionId:number
}

)


{

const[amount,setAmount]= useState("");

const[message,setMessage]= useState("");

const saveBid = async() =>
{

try
{

await createBid(
{
auctionId:auctionId,


bidAmount:Number(amount)
});

setMessage("Bid placed");

setAmount("");

}

catch
{

setMessage("Bid failed");

}

};

return(

<div className="form-container">

<h2>Bid on Auction</h2>

<input

type = "number"

placeholder = "Bid amount"

value={amount}

onChange={
e =>
    
setAmount(e.target.value)}

/>

<button onClick=
{

saveBid

}
>

Place Bid

</button>

<p>{message}</p>

</div>

);

}

export default BidForm;