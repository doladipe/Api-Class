// useEffect: Side Effects & Lifecycle
// What is it?
// useEffect is a hook that let's you perfom side effects in your components
// Data fetching
// Dom Manipulation
// Timers

// createContext: Global State
// What is it?
// createContext creates a Context Object -  a way to pass data globally to multiple
// components without prop drilling.
// used with:
// createContext - to create the context
// Context.Provider - to wrap and provide data
// useContext - to read the data

// useState
// State is a built in object in React used to store data that determines how a component
// behaves or renders. When the state changes, the component
// re-renders automatically to reflect those changes. Think of state like a
// memory inside a component

// import react hooks and functions needed
import React from "react";
import { createContext, useEffect, useState } from "react";

// create a new context for coin data from the API
export const CoinContext = createContext();

// Define the CoinProvider component that will wrap other component

const CoinProvider = (props) => {
  // State to store all coins data fetched from API
  const [allCoins, setAllCoins] = useState([]);

  // State to store currency information (default to Nigerian Currency)
  const [currency, setCurrency] = useState({ name: "ngn", symbol: "₦" });

  // A function to fetch all coins data from COINGECKO API
  const fetchAllcoins = async () => {
    //   API endpoint with dynamic currency parameter
    const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency.name}`;

    //   Request options including header and API keys
    const options = {
      method: "GET",
      headers: {
        accept: "application/json",
        "x-cg-demo-api-key": "CG-8CjUsf2gTyWCX4VziqUiar9h",
      },
    };
    // Fetch data from API
    fetch(url, options)
      .then((res) => res.json()) // Converts response to JSON format
      .then((json) => {
        setAllCoins(json); //Update all coins state with fetched data
        console.log(json); // Check if data was fetched
      })
      .catch((err) => console.error(err));
  };

  // Create a useEffect hook to fetch coin data when coin components mounts
  useEffect(() => {
    fetchAllcoins();
  }, [currency]); // Dependency array - runs effect when currency changes

  //   Object containing all values and functions to be provided via context

  const contextValue = {
    allCoins,
    currency,
    setCurrency,
  };

  // Render the context provider with the context value
  // and pass through any child components

  return (
    <CoinContext.Provider value={contextValue}>
      {props.children}
    </CoinContext.Provider>
  );
};

export default CoinProvider;
