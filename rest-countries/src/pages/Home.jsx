import { useEffect, useMemo, useState } from "react";
import Header from "../components/Header.jsx";
import SearchBar from "../components/SearchBar.jsx";
import RegionFilter from "../components/RegionFilter.jsx";
import CountryGrid from "../components/CountryGrid.jsx";

export default function Home() {
  const [countries, setCountries] = useState([]);
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;

    async function load() {
      try {
        setLoading(true);
        setError("");

        const res = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,cca3,flags,population,region,capital"
        );
        if (!res.ok) throw new Error("API error");
        const data = await res.json();

        if (!alive) return;
        setCountries(data);
      } catch (e) {
        if (!alive) return;
        setError("Could not load countries. Try refreshing.");
      } finally {
        if (!alive) return;
        setLoading(false);
      }
    }

    load();
    return () => {
      alive = false;
    };
  }, []);

  const filtered = useMemo(() => {
    return countries.filter((c) => {
      const name = c?.name?.common ?? "";
      const matchesQuery = name.toLowerCase().includes(query.toLowerCase());
      const matchesRegion = region === "All" || c.region === region;
      return matchesQuery && matchesRegion;
    });
  }, [countries, query, region]);

  return (
    <>
      <Header />

      <main className="container">
        <div className="toolbar">
          <SearchBar value={query} onChange={setQuery} />
          <RegionFilter value={region} onChange={setRegion} />
        </div>

        {loading && <p className="muted">Loading countries…</p>}
        {!loading && error && <p className="muted">{error}</p>}
        {!loading && !error && <CountryGrid countries={filtered} />}
      </main>
    </>
  );
}
