import { Outlet } from "react-router-dom";
import NavShell from "./NavShell.jsx";
import Footer from "./Footer.jsx";

/**
 * Route-level shell shared by every vertical: sets the vertical's accent CSS
 * vars (consumed by all shared components), renders the sticky nav + footer,
 * and slots the vertical's pages via <Outlet/>.
 */
export default function SiteLayout({ accent, brand, icon, homePath, links, cta, footerTagline }) {
  return (
    <div style={{ "--accent": accent }} className="flex min-h-screen flex-col">
      <NavShell brand={brand} icon={icon} homePath={homePath} links={links} cta={cta} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer brand={brand} tagline={footerTagline} />
    </div>
  );
}
