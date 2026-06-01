export interface Bid {
    bidId: number;
    bidAmount: number;
    timestamp: string;
    auctionId: number;
    userId: number;

    user?: {
        userId: number;
        name: string;
    };
}

export interface Auction {
    auctionId: number;
    title: string;
    item: string;
    currentPrice: number;
    startTime: string;
    endTime: string;
    userId: number;

    user?: {
        userId: number;
        name: string;
    };

    bids?: Bid[];
}

export interface CreateAuction {
    title: string;
    item: string;
    currentPrice: number;
    endTime: string;
}

export interface CreateBid {
    auctionId: number;
    bidAmount: number;
}

export interface Login {
    email: string;
    password: string;
}

export interface Register {
    userName: string;
    email: string;
    password: string;
}