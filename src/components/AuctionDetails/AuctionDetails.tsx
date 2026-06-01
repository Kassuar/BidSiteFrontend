import {useEffect,useState} from "react";

import {useParams} from "react-router-dom";

import {getAuctionById} from "../../services/AuctionService";

import BidForm from "../BidForm/BidForm";

import type {Auction} from "../../types/Types";

import { getUserId } from "../../services/UserService";

function AuctionDetails()
{
    const { id } =useParams();

    const[auction,setAuction]=useState<Auction|null>(null);

    const loadAuction =async() =>
{

    const data =await getAuctionById(Number(id));

    setAuction(data);

};

useEffect(() =>{loadAuction();},[]);

if(!auction)

{

return(

<div className="container">

<p>Loading...</p>

</div>

);
}

return(

<div className="container">

<div className="auction-card">

<h1>{auction.title}</h1>

<p>Item:{auction.item}</p>

<p>Current Price:{auction.currentPrice}</p>

<p>Created By:{auction.user?.name}</p>

<p>Ends:{auction.endTime}</p>

</div>

<div className="auction-card">

<h2>Bids</h2>

{
auction.bids?.length?

auction.bids.map(
bid =>

<div className="bid-card" key={bid.bidId}>

<p>{bid.user?.name}</p>

<p>Amount:{bid.bidAmount}</p>

</div>

):

<p>No bids</p>

}

</div>

{auction.userId !== Number(getUserId()) && (
    <BidForm auctionId={auction.auctionId} />
)}

</div>

);

}

export default AuctionDetails;