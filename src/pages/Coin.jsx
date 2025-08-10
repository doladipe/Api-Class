import React, { useContext } from "react";
import { CoinContext } from "../context/CoinContext";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

const Coin = () => {
  const { coinId } = useParams();
  const { allCoins } = useContext(CoinContext);

  const coinData = allCoins.find((coin) => coin.id === coinId);

  if (!coinData) {
    return <div className="text-center py-10">Coin Not Found</div>;
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md bg-gray-950 rounded-xl shadow-lg border border-gray-900">
        <div className="flex items-center p-6 space-x-4 border-b border-gray-900">
          <img src={coinData.image} alt="" className="w-14" />

          <div className="">
            <h1 className="text-2xl font-bold text-white ">{coinData.name}</h1>
            <p className="text-gray-400">
              {coinData.symbol.toUpperCase()}
            </p>{" "}
          </div>
        </div>

        <div className="p-6 space-y-5">
          <div className="flex justify-between items-center">
            <div className="text-gray-400">Current Price</div>
            <span className="text-xl font-medium text-indigo-500">
              ₦{coinData.current_price.toLocaleString()}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <div className="text-gray-400">Market Cap</div>
            <span className="text-xl font-medium text-indigo-500">
              ${coinData.market_cap.toLocaleString()}
            </span>
          </div>
        </div>
        <p className="text-xs text-center font-light text-gray-600 py-4">
          Developed by Ifedola Ogundipe
        </p>
      </div>
    </div>
  );
};
export default Coin;
