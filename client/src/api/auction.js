import axios from "axios";
import {
  mockAuctions,
  mockDashboardStats,
  mockUser,
} from "./mock/data";

const VITE_AUCTION_API = import.meta.env.VITE_AUCTION_API;
const useMock = import.meta.env.VITE_USE_MOCK === "true";

const mockDelay = async (value) => value;


// getting list of all auction
export const getAuctions = async () => {
  try {
    if (useMock) return mockDelay(mockAuctions);

    const res = await axios.get(`${VITE_AUCTION_API}`, { withCredentials: true });
    return res.data;
  } catch (error) {
    console.log("Error on getting auction data", error.message);
  }
};

// getting list of all auction
export const getMyAuctions = async () => {
  try {
    if (useMock) {
      return mockDelay(
        mockAuctions.filter((auction) => auction.seller._id === mockUser.user._id)
      );
    }

    const res = await axios.get(`${VITE_AUCTION_API}/myauction`, {
      withCredentials: true,
    });
    return res.data;
  } catch (error) {
    console.log("Error on getting my auction data", error.message);
  }
};


// getting single auction using _id
export const viewAuction = async (id) => {
  try {
    if (useMock) {
      const found = mockAuctions.find((a) => a._id === id);
      return mockDelay(found || mockAuctions[0]);
    }

    const res = await axios.get(`${VITE_AUCTION_API}/${id}`, {
      withCredentials: true,
    });
    return res.data;
  } catch (error) {
    console.log("Error on getting auction data", error.message);
  }
};

// placing bid for auction
export const placeBid = async ({ bidAmount, id }) => {
  try {
    if (useMock) {
      const auction = mockAuctions.find((a) => a._id === id);
      if (auction) {
        const numericBid = Number(bidAmount) || auction.currentPrice + 1;
        auction.currentPrice = Math.max(auction.currentPrice, numericBid);
        auction.bidsCount += 1;
        auction.bids.push({
          bidder: mockUser.user,
          bidAmount: numericBid,
          bidTime: new Date().toISOString(),
        });
      }
      return mockDelay({ message: "Bid placed (mock)" });
    }

    const res = await axios.post(
      `${VITE_AUCTION_API}/${id}`,
      { bidAmount },
      { withCredentials: true }
    );
    return res.data;
  } catch (error) {
    console.log("Error placing bid", error.message);
  }
};


// creating new auction
export const createAuction = async (data) => {
  try {
    if (useMock) {
      const newAuction = {
        _id: `mock-${Date.now()}`,
        bids: [],
        bidsCount: 0,
        currentPrice: Number(data.startingPrice) || 0,
        seller: mockUser.user,
        timeLeft: Math.max(new Date(data.itemEndDate) - new Date(), 0),
        ...data,
      };
      mockAuctions.unshift(newAuction);
      return mockDelay(newAuction);
    }

    const formData = new FormData();
    formData.append("itemName", data.itemName);
    formData.append("startingPrice", data.startingPrice);
    formData.append("itemDescription", data.itemDescription);
    formData.append("itemCategory", data.itemCategory);
    formData.append("itemStartDate", data.itemStartDate);
    formData.append("itemEndDate", data.itemEndDate);
    formData.append("itemPhoto", data.itemPhoto);

    const res = await axios.post(`${VITE_AUCTION_API}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      withCredentials: true,
    });
    return res.data;
  } catch (error) {
    console.log("Error creating auction", error.message);
  }
};

// getting single auction using _id
export const dashboardStats = async () => {
  try {
    if (useMock) return mockDelay(mockDashboardStats);

    const res = await axios.get(`${VITE_AUCTION_API}/stats`, {
      withCredentials: true,
    });
    return res.data;
  } catch (error) {
    console.log("Error on getting dashboard data", error.message);
  }
};