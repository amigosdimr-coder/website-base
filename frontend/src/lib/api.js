import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

export const api = axios.create({ baseURL: API });

export const formatPrice = (p, listingType) => {
  if (!p && p !== 0) return "";
  if (listingType === "rent") {
    return `\u20B9${p.toLocaleString("en-IN")}/mo`;
  }
  if (p >= 10000000) return `\u20B9${(p / 10000000).toFixed(2)} Cr`;
  if (p >= 100000) return `\u20B9${(p / 100000).toFixed(2)} L`;
  return `\u20B9${p.toLocaleString("en-IN")}`;
};

export const CITIES = [
  { name: "Mumbai", image: "https://images.unsplash.com/photo-1594146032116-80033545b0b8?w=600&q=80" },
  { name: "Bangalore", image: "https://images.unsplash.com/photo-1723110994499-df46435aa4b3?w=600&q=80" },
  { name: "Delhi", image: "https://images.unsplash.com/photo-1722421492323-eaf9c401befe?w=600&q=80" },
  { name: "Gurgaon", image: "https://images.unsplash.com/photo-1721815693498-cc28507c0ba2?w=600&q=80" },
  { name: "Hyderabad", image: "https://images.unsplash.com/photo-1648197685224-18c96a8d116d?w=600&q=80" },
  { name: "Pune", image: "https://images.unsplash.com/photo-1655265173030-d00b02130c51?w=600&q=80" },
];
