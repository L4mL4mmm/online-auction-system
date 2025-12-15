// Mock data used when VITE_USE_MOCK=true to let the UI run without the backend.

const seller = { _id: "u1", name: "Demo Seller", email: "demo@example.com" };
const buyer = { _id: "u2", name: "Demo Buyer", email: "buyer@example.com" };

const now = Date.now();
const dayMs = 1000 * 60 * 60 * 24;

export const mockAuctions = [
  {
    _id: "a1",
    itemName: "Vintage Camera",
    itemDescription: "Classic 35mm film camera in great condition.",
    itemCategory: "Electronics",
    itemPhoto: "https://picsum.photos/seed/camera/600/400",
    startingPrice: 120,
    currentPrice: 165,
    bidsCount: 5,
    bids: [
      {
        bidder: buyer,
        bidAmount: 165,
        bidTime: new Date(now - 2 * 60 * 60 * 1000).toISOString(),
      },
      {
        bidder: seller,
        bidAmount: 150,
        bidTime: new Date(now - 6 * 60 * 60 * 1000).toISOString(),
      },
    ],
    itemEndDate: new Date(now + 3 * dayMs).toISOString(),
    timeLeft: 3 * dayMs,
    seller,
  },
  {
    _id: "a2",
    itemName: "Gaming Laptop",
    itemDescription: "RTX graphics, 16GB RAM, 1TB SSD. Perfect for AAA titles.",
    itemCategory: "Computers",
    itemPhoto: "https://picsum.photos/seed/laptop/600/400",
    startingPrice: 900,
    currentPrice: 1020,
    bidsCount: 8,
    bids: [
      {
        bidder: buyer,
        bidAmount: 1020,
        bidTime: new Date(now - 1 * 60 * 60 * 1000).toISOString(),
      },
    ],
    itemEndDate: new Date(now + 1.5 * dayMs).toISOString(),
    timeLeft: 1.5 * dayMs,
    seller,
  },
  {
    _id: "a3",
    itemName: "Electric Guitar",
    itemDescription: "Sunburst finish, maple neck, includes gig bag.",
    itemCategory: "Music",
    itemPhoto: "https://picsum.photos/seed/guitar/600/400",
    startingPrice: 400,
    currentPrice: 430,
    bidsCount: 2,
    bids: [
      {
        bidder: buyer,
        bidAmount: 430,
        bidTime: new Date(now - 5 * 60 * 60 * 1000).toISOString(),
      },
    ],
    itemEndDate: new Date(now - 1 * dayMs).toISOString(), // ended
    timeLeft: 0,
    seller,
  },
];

export const mockUser = {
  user: {
    _id: seller._id,
    name: seller.name,
    email: seller.email,
    role: "user",
  },
};

export const mockAdminDashboard = {
  totalUsers: 42,
  totalAuctions: mockAuctions.length,
  activeAuctions: mockAuctions.filter((a) => new Date(a.itemEndDate) > new Date()).length,
  totalBids: mockAuctions.reduce((sum, a) => sum + a.bidsCount, 0),
};

export const mockUsersList = {
  users: [
    { _id: "u1", name: "Demo Seller", email: "demo@example.com", role: "user" },
    { _id: "u2", name: "Demo Buyer", email: "buyer@example.com", role: "user" },
  ],
  page: 1,
  totalPages: 1,
  totalUsers: 2,
};

export const mockLoginHistory = [
  {
    id: "l1",
    dateTime: "Jan 01, 2025, 10:00 AM",
    ipAddress: "127.0.0.1",
    location: "Localhost",
    isp: "Mock ISP",
    device: "Desktop",
  },
  {
    id: "l2",
    dateTime: "Jan 02, 2025, 2:30 PM",
    ipAddress: "127.0.0.1",
    location: "Localhost",
    isp: "Mock ISP",
    device: "Desktop",
  },
];

export const mockContactResponse = { message: "Message sent (mock)." };

export const mockDashboardStats = {
  totalAuctions: mockAuctions.length,
  activeAuctions: mockAdminDashboard.activeAuctions,
  totalRevenue: 12345,
  totalUsers: mockAdminDashboard.totalUsers,
};

