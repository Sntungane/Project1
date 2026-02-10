import { Link } from "react-router-dom";

export default function CountryCard({ country }) {
  const name = country?.name?.common ?? "—";
  const flag = country?.flags?.svg || country?.flags?.png;
  const population = country?.population?.toLocaleString?.() ?? "—";
  const region = country?.region ?? "—";
  const capital = country?.capital?.[0] ?? "—";

  return (
    <Link className="card" to={`/country/${country.cca3}`}>
      <img className="card-flag" src={flag} alt={`${name} flag`} />
      <div className="card-body">
        <h3 className="card-title">{name}</h3>
        <p>
          <strong>Population:</strong> {population}
        </p>
        <p>
          <strong>Region:</strong> {region}
        </p>
        <p>
          <strong>Capital:</strong> {capital}
        </p>
      </div>
    </Link>
  );
}
