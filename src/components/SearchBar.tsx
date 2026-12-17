import { useNavigate } from "react-router-dom";
import { useState } from "react";

/**
 * The homepage search bar — the category's hero element. Fields mirror the
 * WORK-LIST item 9 search: destination, departure port, month, cruise
 * line, duration. Submits to the results page as query parameters.
 */
export function SearchBar() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState("");
  const [port, setPort] = useState("");
  const [month, setMonth] = useState("");
  const [line, setLine] = useState("");
  const [maxNights, setMaxNights] = useState("");

  return (
    <form
      className="search-bar"
      aria-label="Find a cruise"
      onSubmit={(e) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (destination) params.set("destination", destination);
        if (port) params.set("port", port);
        if (month) params.set("month", month);
        if (line) params.set("line", line);
        if (maxNights) params.set("maxNights", maxNights);
        navigate(`/search?${params.toString()}`);
      }}
    >
      <label>
        Destination
        <input
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          placeholder="Caribbean, Mexico, Alaska…"
        />
      </label>
      <label>
        Departure port
        <input value={port} onChange={(e) => setPort(e.target.value)} placeholder="Galveston, Miami…" />
      </label>
      <label>
        Month
        <input type="month" value={month} onChange={(e) => setMonth(e.target.value)} />
      </label>
      <label>
        Cruise line
        <input value={line} onChange={(e) => setLine(e.target.value)} placeholder="Any line" />
      </label>
      <label>
        Trip length
        <select value={maxNights} onChange={(e) => setMaxNights(e.target.value)}>
          <option value="">Any length</option>
          <option value="4">Up to 4 nights</option>
          <option value="7">Up to 7 nights</option>
          <option value="14">Up to 14 nights</option>
        </select>
      </label>
      <button type="submit">Search Cruises</button>
    </form>
  );
}
