import { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { AGENCY } from "../data/site";
import { FLAGSHIP_SAILING } from "../data/sailings";

/**
 * Site frame (Phase 2 design system, DESIGN-DIRECTION.md):
 *  - slim header: wordmark + a Message link. No phone number anywhere on
 *    this site (Sam's Dec 18, 2026 NO-PHONE rule).
 *  - footer: full navigation + the agency disclosure.
 *  - sticky mobile bottom bar ("Reserve your spot", >= 56px) that hides
 *    while a form is in use, and stays off the form pages themselves.
 */
export function Layout() {
  const { pathname } = useLocation();
  const [formInUse, setFormInUse] = useState(false);

  useEffect(() => {
    const inForm = (node: EventTarget | null) =>
      node instanceof Element && node.closest("form") !== null;
    const onFocusIn = (e: FocusEvent) => setFormInUse(inForm(e.target));
    const onFocusOut = (e: FocusEvent) => {
      if (!inForm(e.relatedTarget)) setFormInUse(false);
    };
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  const onFormPage = pathname.startsWith("/reserve") || pathname === "/contact";
  const showBottomBar = !onFormPage && !formInUse;

  return (
    <div className={`site-frame${showBottomBar ? " has-bottom-bar" : ""}`}>
      <header className="site-header">
        <div className="site-header-inner">
          <Link to="/" className="brand">
            {AGENCY.name}
          </Link>
          <Link to="/contact" className="btn btn-primary header-message">
            Message us
          </Link>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <p className="footer-brand">{AGENCY.name}</p>
          <p>
            A cruise travel agency in {AGENCY.homeBase}, run by Sam Mac Ford of{" "}
            {AGENCY.eventsBrand}. Every booking is handled personally by a named agent — send a
            message and you will hear back from the person who booked your cruise.
          </p>
          <nav aria-label="Site">
            <Link to="/search">Find a Cruise</Link>
            <Link to="/houston-party-cruise-2027">2027 Houston Party Cruise</Link>
            <Link to="/about">Why Book With Us</Link>
            <Link to="/contact">Contact</Link>
          </nav>
          <nav aria-label="Legal">
            <Link to="/terms">Terms</Link>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/fees">Fee Disclosures</Link>
          </nav>
          {/* Seller-of-travel / agency disclosure lines render here once the
              Phase 0 credentials (WORK-LIST item 2) are settled. Nothing is
              displayed until the agency actually holds it. */}
          <p className="footer-note">
            {AGENCY.name} is an independent travel agency selling cruises as an agent. Cruise
            fares are per person based on double occupancy unless stated otherwise. Final pricing
            — fare, taxes &amp; port fees, and any fee — is itemized and confirmed by your agent
            in writing before any payment is taken.
          </p>
        </div>
      </footer>

      <div className="bottom-bar" hidden={!showBottomBar}>
        <p className="bottom-bar-text">
          <strong>{FLAGSHIP_SAILING.title}</strong>
          Sep 16–20, 2027 · Carnival Horizon
        </p>
        <Link to={`/reserve/${FLAGSHIP_SAILING.id}`} className="btn btn-on-dark">
          Reserve your spot
        </Link>
      </div>
    </div>
  );
}
