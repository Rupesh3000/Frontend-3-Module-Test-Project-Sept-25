import React, { useEffect, useState } from "react";
import fetchCryptoData from "../api/cryptoAPI.js";
import CryptoTable from "../components/CryptoTable.jsx";

const Home = () => {
  const [cryptoData, setCryptoData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("market_cap"); // default sorting by market cap
  const [sortOrder, setSortOrder] = useState("desc"); // highest first

  useEffect(() => {
    setLoading(true);
    fetchCryptoData()
      .then((data) => {
        setCryptoData(data);
        setError("");
      })
      .catch((err) => {
        setError("Failed to fetch data");
        console.error(err);
      })
      .finally(() => setLoading(false));
  }, []);
 

  // Filter data based on searchTerm
  const filteredData = cryptoData.filter((crypto) => {
    return (
      crypto.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      crypto.symbol.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  // Sort filtered data
  const sortedData = [...filteredData].sort((a, b) => {
    if (sortBy === "market_cap") {
      return sortOrder === "asc"
        ? a.market_cap - b.market_cap
        : b.market_cap - a.market_cap;
    } else if (sortBy === "percentage") {
      return sortOrder === "asc"
        ? a.price_change_percentage_24h - b.price_change_percentage_24h
        : b.price_change_percentage_24h - a.price_change_percentage_24h;
    } else {
      return 0; // no sorting
    }
  });
  const handleSortByMarketCap = () => {
    const newSortOrder =
      sortBy === "market_cap" && sortOrder === "desc" ? "asc" : "desc";
    setSortBy("market_cap");
    setSortOrder(newSortOrder);
  };

  const handleSortByPercentage = () => {
    const newSortOrder =
      sortBy === "percentage" && sortOrder === "desc" ? "asc" : "desc";
    setSortBy("percentage");
    setSortOrder(newSortOrder);
  };

  if (loading)
    return (
      <div
        style={{
          backgroundColor: "#000",
          minHeight: "100vh",
          padding: "20px",
          color: "white",
        }}
      >
        <p>Loading...</p>
      </div>
    );

  if (error)
    return (
      <div
        style={{
          backgroundColor: "#000",
          minHeight: "100vh",
          padding: "20px",
          color: "white",
        }}
      >
        <p>{error}</p>
      </div>
    );

  return (
    <div
      style={{
        backgroundColor: "#000",
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      <CryptoTable
        data={sortedData}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onSortByMarketCap={handleSortByMarketCap}
        onSortByPercentage={handleSortByPercentage}
      />
    </div>
  );
};

export default Home;
