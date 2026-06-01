import type {
    Auction,
    CreateAuction
} from "../types/Types";

import { getToken } from "./UserService";

const url = "http://localhost:5021/api/auction";

export const getAllAuctions = async (): Promise<Auction[]> => {

    const response = await fetch(url, {
        headers: {
            Authorization: `Bearer ${getToken()}`
        }
    });

    if (!response.ok) {
        return [];
    }

    const text = await response.text();

    if (!text) {
        return [];
    }

    return JSON.parse(text);
};

export const getAuctionById = async (
    id: number
): Promise<Auction | null> => {

    const response = await fetch(
        `${url}/${id}`,
        {
            headers: {
                Authorization: `Bearer ${getToken()}`
            }
        }
    );

    if (!response.ok) {
        return null;
    }

    const text = await response.text();

    if (!text) {
        return null;
    }

    return JSON.parse(text);
};

export const searchAuction = async (
    title: string
): Promise<Auction[]> => {

    const response = await fetch(
        `${url}/search?title=${title}`,
        {
            headers: {
                Authorization: `Bearer ${getToken()}`
            }
        }
    );

    if (!response.ok) {
        return [];
    }

    const text = await response.text();

    if (!text) {
        return [];
    }

    return JSON.parse(text);
};

export const createAuction = async (
    auction: CreateAuction
) => {

    const response = await fetch(url, {
        method: "POST",

        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getToken()}`
        },

        body: JSON.stringify(auction)
    });

    if (!response.ok) {

        const text =
        await response.text();

        console.log(text);

        throw new Error(
            "Create failed"
        );
    }

    return await response.json();
};