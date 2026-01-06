import React, { useState } from "react";
import "../App.css";
import cloud from "../images/Clouds.png";
import rain from "../images/Rain.png";
import clear from "../images/Clear.png";
import mist from "../images/Mist.png";
import errorImg from "../images/Error.png";
import { FaSearch } from "react-icons/fa";

const Myapp = () => {
  const [search, setSearch] = useState("");
  const [data, setData] = useState();
  const [error, setError] = useState("");

  const API_KEY = "e008def09a5896f639fe96181b79ac3a";

  const myFun = async () => {
    if (search === "") {
      setError("Please Enter Name");
      return;
    }

    const get = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${search}&appid=${API_KEY}&units=metric`
    );
    const jsonData = await get.json();

    setData(jsonData);

    if (jsonData.cod === "404") {
      setError("Please Enter Valid Name !");
    } else {
      setError("");
    }

    setSearch("");
  };

  return (
    <div className="container">
      
      {/* SEARCH BAR */}
      <div className="inputs">
        <input
          type="text"
          placeholder="Enter city, Country"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button onClick={myFun}>
          <FaSearch color="white" size={20} />
        </button>
      </div>

      {/* ERROR SECTION */}
      {error && (
        <div className="errorPage">
          <p>{error}</p>
          <img src={errorImg} alt="error" />
        </div>
      )}

      {/* WEATHER SECTION */}
      {data && data.weather && (
        <div className="weathers">
          <h2 className="cityName">{data.name}</h2>

          <img
            src={
              data.weather[0].main === "Clouds"
                ? cloud
                : data.weather[0].main === "Rain"
                ? rain
                : data.weather[0].main === "Clear"
                ? clear
                : data.weather[0].main === "Mist"
                ? mist
                : cloud
            }
            alt="weather"
          />

          <h2 className="temprature">{Math.trunc(data.main.temp)}°C</h2>
          <p className="climate">{data.weather[0].description}</p>
        </div>
      )}
    </div>
  );
};

export default Myapp;
