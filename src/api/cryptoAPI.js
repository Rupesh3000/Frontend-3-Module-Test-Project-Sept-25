// api/cryptoAPI.js

// 1. Base URL for CoinGecko API
const BASE_URL =
  " https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false";

// 2. Function to fetch top 10 coins
async function fetchCryptoData() {
  try {
    const res = await fetch(BASE_URL);
    if (!res.ok) {
      throw new Error("Failed to fetch data");
    }
    return await res.json();
  } catch (err) {
    console.error("API Error:", err.message);
    return [];
  }
}

export default fetchCryptoData;
