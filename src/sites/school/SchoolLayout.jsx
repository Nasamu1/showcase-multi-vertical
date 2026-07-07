import SiteLayout from "../../shared/components/SiteLayout.jsx";

/** Route shell for the school vertical — violet accent. */
export default function SchoolLayout() {
  return (
    <SiteLayout
      accent="#a78bfa"
      brand="Northbridge"
      icon="✎"
      homePath="/school"
      links={[
        { label: "Programs", href: "/school#programs" },
        { label: "News & events", href: "/school#news" },
        { label: "Apply", href: "/school#apply" },
      ]}
      footerTagline="Curiosity first. Excellence always."
    />
  );
}
