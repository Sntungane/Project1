import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Header from "../components/Header.jsx";

export default function CountryDetail() {
  const { code } = useParams();
  const [country, setCountry] = useState(null);
  const [borderNames, setBorderNames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;

    async function load() {
      try {
        setLoading(true);
        setError("");
        setCountry(null);
        setBorderNames([]);

        const res = await fetch(`https://restcountries.com/v3.1/alpha/${code}`);
        if (!res.ok) throw new Error("API error");
        const data = await res.json();
        const c = data[0];

        if (!alive) return;
        setCountry(c);

        // Load border country names (so buttons show names, not just codes)
        const borders = c?.borders ?? [];
        if (borders.length) {
          const borderRes = await fetch(
            `https://restcountries.com/v3.1/alpha?codes=${borders.join(
              ","
            )}&fields=name,cca3`
          );
          if (borderRes.ok) {
            const borderData = await borderRes.json();
            if (!alive) return;
            setBorderNames(borderData);
          }
        }
      } catch (e) {
        if (!alive) return;
        setError("Could not load this country. Try going back.");
      } finally {
        if (!alive) return;
        setLoading(false);
      }
    }

    load();
    return () => {
      alive = false;
    };
  }, [code]);

  const details = useMemo(() => {
    if (!country) return null;

    const nativeName =
      Object.values(country.name?.nativeName ?? {})[0]?.common ?? "—";
    const population = country.population?.toLocaleString?.() ?? "—";
    const capital = country.capital?.[0] ?? "—";
    const tld = country.tld?.join(", ") ?? "—";

    const currencies =
      Object.values(country.currencies ?? {})
        .map((c) => c?.name)
        .filter(Boolean)
        .join(", ") || "—";

    const languages =
      Object.values(country.languages ?? {}).join(", ") || "—";

    return { nativeName, population, capital, tld, currencies, languages };
  }, [country]);

  return (
    <>
      <Header />

      <main className="container detail-page">
        <div style={{ padding: "2rem 0" }}>
          <Link className="button" to="/">
            ← Back
          </Link>
        </div>

        {loading && <p className="muted">Loading…</p>}
        {!loading && error && <p className="muted">{error}</p>}

        {!loading && country && details && (
          <section className="detail">
            <img
              className="detail-flag"
              src={country.flags?.svg || country.flags?.png}
              alt={`${country.name?.common ?? "Country"} flag`}
            />

            <div className="detail-info">
              <h1 className="detail-title">{country.name?.common ?? "—"}</h1>

              <div className="detail-cols">
                <div className="detail-col">
                  <p>
                    <strong>Native Name:</strong> {details.nativeName}
                  </p>
                  <p>
                    <strong>Population:</strong> {details.population}
                  </p>
                  <p>
                    <strong>Region:</strong> {country.region ?? "—"}
                  </p>
                  <p>
                    <strong>Sub Region:</strong> {country.subregion ?? "—"}
                  </p>
                  <p>
                    <strong>Capital:</strong> {details.capital}
                  </p>
                </div>

                <div className="detail-col">
                  <p>
                    <strong>Top Level Domain:</strong> {details.tld}
                  </p>
                  <p>
                    <strong>Currencies:</strong> {details.currencies}
                  </p>
                  <p>
                    <strong>Languages:</strong> {details.languages}
                  </p>
                </div>
              </div>

              <div className="borders">
                <strong>Border Countries:</strong>
                <div className="borders-list">
                  {borderNames.length ? (
                    borderNames.map((b) => (
                      <Link
                        key={b.cca3}
                        to={`/country/${b.cca3}`}
                        className="button button-small"
                      >
                        {b.name?.common ?? b.cca3}
                      </Link>
                    ))
                  ) : (
                    <span className="muted">None</span>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </>
  );
}
