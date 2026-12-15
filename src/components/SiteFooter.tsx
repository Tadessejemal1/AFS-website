import { Link } from "@tanstack/react-router";
import { useSite } from "@/lib/site-context";
import { SiteContactLinks } from "@/components/SiteContactLinks";
import { SocialLinks } from "@/components/SocialLinks";
import afsLogoWhite from "@/assets/afs-logo-white.svg";

export function SiteFooter() {
  const { t } = useSite();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand-col">
            <div className="brand">
              <img
                src={afsLogoWhite}
                alt="AFS Automotive Fleet Services International PLC"
                className="foot-logo"
                width={210}
                height={98}
                loading="lazy"
              />
            </div>
            <p className="foot-desc">{t("foot.desc")}</p>
            <SiteContactLinks variant="footer" />
            <SocialLinks variant="icons" />
          </div>

          <div className="foot-links-col">
            <h5>{t("foot.company")}</h5>
            <ul>
              <li><Link to="/about">{t("foot.link.about")}</Link></li>
              <li><Link to="/sustainability">{t("foot.link.sustainability")}</Link></li>
              <li><Link to="/clients">{t("foot.link.clients")}</Link></li>
              <li><Link to="/documents">{t("nav.documents")}</Link></li>
            </ul>
          </div>

          <div className="foot-links-col">
            <h5>{t("foot.services")}</h5>
            <ul>
              <li><Link to="/services" hash="fleet-management">{t("foot.link.fleet")}</Link></li>
              <li><Link to="/services" hash="ev-service">{t("foot.link.ev")}</Link></li>
              <li><Link to="/facilities">{t("foot.link.facilities")}</Link></li>
              <li><Link to="/services" hash="roadside-assistance">{t("home.svc.08.t")}</Link></li>
            </ul>
          </div>

          <div className="foot-links-col foot-cta-col">
            <h5>{t("foot.contact")}</h5>
            <p className="foot-cta-text">{t("con.info.locationV")}</p>
            <p className="foot-cta-text foot-hours">{t("con.info.hoursV")}</p>
            <Link to="/contact" className="foot-cta-btn">
              {t("nav.cta")}
            </Link>
          </div>
        </div>

        <div className="foot-bottom">
          <span>{t("foot.copyright")}</span>
          <span>{t("foot.est")}</span>
        </div>
      </div>
    </footer>
  );
}
