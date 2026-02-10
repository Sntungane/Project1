import CountryCard from "./CountryCard";

export default function CountryGrid({ countries }) {
  if (!countries.length) {
    return <p className="muted">No countries found.</p>;
  }

  return (
    <section className="grid" aria-label="Country list">
      {countries.map((country) => (
        <CountryCard key={country.cca3} country={country} />
      ))}
    </section>
  );
}
