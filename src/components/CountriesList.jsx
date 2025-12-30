import { useEffect, useState } from "react";
// import countriesData from "../../countriesData";
import CountryCard from "./CountryCard";
import CountryListShimmer from "./ShimmerComponents/CountryListShimmer";

const CountriesList = ({ query }) => {
  const [countriesData, setCountriesData] = useState([]);

  useEffect(() => {
    fetch(`https://cdn.jsdelivr.net/gh/Aman-Mishra-1/CountriesData/data.json`, {
      method: "GET",
    })
      .then((res) => res.json())
      .then((data) => setCountriesData(data));
  }, []);

  return (
    <>
      {!countriesData.length ? (
        <CountryListShimmer />
      ) : (
        <div className="countries-container">
          {countriesData
            .filter((country) => {
              return (
                country.name.common
                  .toLowerCase()
                  .includes(query.toLowerCase()) ||
                country.region.toLowerCase().includes(query.toLowerCase())
              );
            })
            .map((country) => {
              return (
                <CountryCard
                  data={country}
                  key={country.name.common}
                  name={country.name.common}
                  flag={country.flags.svg}
                  population={country.population.toLocaleString("en-IN")}
                  region={country.region}
                  capital={country.capital?.[0]}
                />
              );
            })}
        </div>
      )}
    </>
  );
};
export default CountriesList;
