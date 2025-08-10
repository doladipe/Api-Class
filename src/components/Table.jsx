import React, { useContext, useEffect, useState } from "react";
import { CoinContext } from "../context/CoinContext";
import { Link } from "react-router-dom";

const Table = () => {
  const { allCoins } = useContext(CoinContext);
  const [displayCoins, setDisplayCoins] = useState([]);

  useEffect(() => {
    setDisplayCoins(allCoins);
  }, [allCoins]);

  return (
    <div className="bg-gray-950 max-w-6xl mx-auto rounded">
      <div className="grid grid-cols-[0.5fr_2fr_1fr_1fr_1fr] p-5 text-sm border-b border-gray-900">
        <p>No</p>
        <p>Coins</p>
        <p>Price</p>
        <p>24H Change</p>
        <p className="hidden sm:block">Market Cap</p>
      </div>

      <div className="">
        {displayCoins.slice(0, 100).map((item, index) => (
          <Link
            className="grid grid-cols-[0.5fr_2fr_1fr_1fr_1fr] p-5 text-sm border-b border-gray-900 items-center hover:bg-gray-900 transition"
            to={`coin/${item.id}`}
            key={index}
          >
            <p className="">{item.market_cap_rank}</p>

            <div className="flex items-center gap-2">
              <img src={item.image} alt="" className="w-9" />
              <p className="">{`${item.name} - ${item.symbol}`}</p>
            </div>

            <p className=""> ₦ {item.current_price.toLocaleString()}</p>

            <p
              className={`${
                item.price_change_percentage_24h > 0
                  ? "text-green-400"
                  : "text-red-600"
              }`}
            >
              {/* {item.price_change_percentage_24h} */}
              {Math.floor(Math.abs(item.price_change_percentage_24h * 10)) / 10}
              %
            </p>

            <p className="hidden sm:block">
              ₦ {item.market_cap.toLocaleString()}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Table;
