import SiteLayout from "../../shared/components/SiteLayout.jsx";

/** Route shell for the real-estate vertical — emerald accent. */
export default function RealEstateLayout() {
  return (
    <SiteLayout
      accent="#34d399"
      brand="Havenly"
      icon="⌂"
      homePath="/real-estate"
      links={[
        { label: "Listings", href: "/real-estate#listings" },
        { label: "Featured", href: "/real-estate#featured" },
        { label: "Agents", href: "/real-estate#agents" },
        { label: "Book a viewing", href: "/real-estate#book" },
      ]}
      footerTagline="Find the home that finds you back."
    />
  );
}
