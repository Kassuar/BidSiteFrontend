import type { CreateBid } from "../types/Types";
import { getToken } from "./UserService";

const url = "http://localhost:5021/api/bid";

export const createBid = async (bid: CreateBid) => {
    const response = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getToken()}`
        },
        body: JSON.stringify(bid)
    });

    if (!response.ok) {
        throw new Error("Bid failed");
    }

    return await response.json();
};

export const getBids = async (auctionId: number) => {
    const response = await fetch(`${url}/${auctionId}`);

    if (!response.ok) {
        return [];
    }

    return await response.json();
};