import { useState } from "react";
import Switch from "@mui/material/Switch";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import useList from "../Config/useList";
import PropertiesCard from "./PropertiesCard";

function Home() {
  const { properties } = useList();

  const [isRent, setIsRent] = useState(false);
  const [city, setCity] = useState(null);
  const [area, setArea] = useState(null);
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);

  const cities = [...new Set(properties.map((p) => p.city))];

  const filteredForBudget = properties.filter(
    (p) =>
      (isRent ? p.type === "rent" : p.type === "buy") &&
      (!city || p.city === city) &&
      (!area || p.area === area),
  );

  const prices = [...new Set(filteredForBudget.map((p) => p.price))].sort(
    (a, b) => a - b,
  );

  const areas = [
    ...new Set(
      properties.filter((p) => !city || p.city === city).map((p) => p.area),
    ),
  ];

  const handleSearch = () => {
    if (min && max && Number(min) > Number(max)) {
      alert("Min budget cannot be greater than Max budget");
      return;
    }

    const filtered = properties.filter(
      (p) =>
        (isRent ? p.type === "rent" : p.type === "buy") &&
        (!city || p.city === city) &&
        (!area || p.area === area) &&
        (!min || p.price >= Number(min)) &&
        (!max || p.price <= Number(max)),
    );

    setResults(filtered);
    setSearched(true);
  };

  const Select = ({ label, value, setValue, options, className }) => (
    <Autocomplete
      value={value}
      className={className}
      onChange={(e, v) => setValue(v)}
      options={options}
      getOptionLabel={(o) =>
        typeof o === "number" ? `₹ ${o.toLocaleString("en-IN")}` : o || ""
      }
      renderInput={(params) => <TextField {...params} label={label} />}
      disableClearable
      popupIcon={null}
      sx={{
        "& .MuiOutlinedInput-root": {
          height: "50px",
        },
      }}
    />
  );

  return (
    <Box className="page">
      <Box className="search-bar">
        <Box className="toggle">
          <span className={!isRent ? "active" : ""}>Buy</span>

          <Switch
            checked={isRent}
            onChange={(e) => setIsRent(e.target.checked)}
          />

          <span className={isRent ? "active" : ""}>Rent</span>
        </Box>

        <Select
          className="city-input"
          label="Enter City Name"
          value={city}
          setValue={(value) => {
            setCity(value);
            setArea(null);
          }}
          options={cities}
        />

        <Select
          className="area-input"
          label="Enter Area Name"
          value={area}
          setValue={setArea}
          options={areas}
        />

        <Select
          label="Max Budget"
          className="max-input"
          value={max}
          setValue={setMax}
          options={prices.filter((p) => !min || p >= Number(min))}
        />

        <Select
          label="Min Budget"
          className="min-input"
          value={min}
          setValue={setMin}
          options={prices.filter((p) => !max || p <= Number(max))}
        />

        <button className="search-btn" onClick={handleSearch}>
          Search
        </button>
      </Box>

      <Box className="results">
        <PropertiesCard
          properties={
            searched
              ? results.slice(0, 5)
              : properties
                  .filter((p) =>
                    isRent ? p.type === "rent" : p.type === "buy",
                  )
                  .slice(0, 9)
          }
        />
      </Box>
    </Box>
  );
}

export default Home;
