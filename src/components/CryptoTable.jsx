import React from "react";

const CryptoTable = ({
  data,
  searchTerm,
  setSearchTerm,
  onSortByMarketCap,
  onSortByPercentage,
}) => {
  console.log(data);
  return (
    <div
      style={{
        backgroundColor: "#000",
        padding: "20px",
        color: "#fff",
        height: "100%",
      }}
    >
      {/* Search + Sort UI */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search By Name or Symbol"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: "8px 12px",
            border: "solid 2px",
            flex: 1,
            backgroundColor: "black",
            color: "white",
            outline: "none",
          }}
        />
        <button
          style={{
            padding: "8px 12px",
            border: "solid 2px",
            cursor: "pointer",
            backgroundColor: "black",
            color: "white",
          }}
          onClick={onSortByMarketCap}
        >
          Sort By Mkt Cap
        </button>
        <button
          style={{
            padding: "8px 12px",
            border: "solid 2px",
            cursor: "pointer",
            backgroundColor: "black",
            color: "white",
          }}
          onClick={onSortByPercentage}
        >
          Sort by percentage
        </button>
      </div>

      {/* Table with hidden thead */}
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead style={{ display: "none" }}></thead>
        <tbody>
          {data.map((crypto) => (
            <tr key={crypto.id} style={{ borderBottom: "1px solid #444" }}>
              <td
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                  padding: "10px 0",
                }}
              >
                <img
                  src={crypto.image}
                  alt={crypto.name}
                  style={{ width: "30px", height: "30px" }}
                />
                {crypto.name}
              </td>
              <td style={{ textAlign: "center" }}>
                {crypto.symbol.toUpperCase()}
              </td>
              <td style={{ textAlign: "center" }}>
                ${crypto.current_price.toLocaleString()}
              </td>
              <td style={{ textAlign: "center" }}>
                ${crypto.total_volume.toLocaleString()}
              </td>
              <td
                style={{
                  textAlign: "center",
                  color:
                    crypto.price_change_percentage_24h > 0 ? "green" : "red",
                }}
              >
                {crypto.price_change_percentage_24h.toFixed(2)}%
              </td>
              <td style={{ textAlign: "center" }}>
                Mkt Cap : ${crypto.market_cap.toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CryptoTable;
