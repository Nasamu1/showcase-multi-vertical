import SiteLayout from "../../shared/components/SiteLayout.jsx";

/** Route shell for the bookstore vertical — rose accent. */
export default function BooksLayout() {
  return (
    <SiteLayout
      accent="#fb7185"
      brand="Foliage"
      icon="❧"
      homePath="/books"
      links={[
        { label: "New releases", href: "/books#new-releases" },
        { label: "Browse genres", href: "/books#genres" },
        { label: "Waitlist", href: "/books#notify" },
      ]}
      footerTagline="Independent books, independently minded."
    />
  );
}
