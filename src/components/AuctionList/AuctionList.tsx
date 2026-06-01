import {
useEffect,
useState
}
from "react";

import {
Link
}
from "react-router-dom";

import {
getAllAuctions
}
from "../../services/AuctionService";

import SearchBar
from "../SearchBar/SearchBar";

import type {
Auction
}
from "../../types/Types";

function AuctionList()
{

const[
auctions,
setAuctions
]
=
useState<
Auction[]
>([]);

const load =
async() =>
{

const data =
await getAllAuctions();

setAuctions(
data
);

};

useEffect(() =>
{
load();

},[]);

return(

<div
className=
"container"
>

<h1>

Active Auctions

</h1>

<SearchBar
setAuctions={
setAuctions
}
/>

<div
className=
"list-container"
>

{
auctions.map(
a =>

<div
className=
"auction-card"

key={
a.auctionId
}
>

<h3>

{
a.title
}

</h3>

<p>

{
a.item
}

</p>

<p>

Current:

{
a.currentPrice
}

</p>

<Link
to={
`/auction/${a.auctionId}`
}
>

Open Auction

</Link>

</div>

)
}

</div>

</div>

);

}

export default
AuctionList;