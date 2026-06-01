import {
useState
}
from "react";

import {
searchAuction
}
from "../../services/AuctionService";

function SearchBar(
{
setAuctions
}:any
)
{

const[
title,
setTitle
]
=
useState("");

const search =
async() =>
{

const data =
await searchAuction(
title
);

setAuctions(
data
);

};

return(

<div>

<input

placeholder=
"Search auctions"

value={
title
}

onChange={
e =>
setTitle(
e.target.value
)
}

/>

<button
onClick={
search
}
>

Search

</button>

</div>

);

}

export default
SearchBar;