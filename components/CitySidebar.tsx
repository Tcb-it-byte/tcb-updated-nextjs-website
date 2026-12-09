import Link from "next/link";
import type { City } from "@/lib/cities";
import { href } from "@/lib/links";
import { buildSidebar } from "@/lib/cityNav";

type Props = {
  city: City;
  hubCls: string;
  activeSvc: string;
  activeSub: string;
};

export default function CitySidebar({ city, hubCls, activeSvc, activeSub }: Props) {
  const side = buildSidebar(city, activeSvc, activeSub);
  return (
    <aside className="cside" aria-label={`${city.name} services`}>
      <div
        style={{
          padding: "26px 22px",
          borderBottom: "1px solid #2e2e2e",
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        <b style={{ fontSize: 22 }}>{city.name}, TX</b>
        <span
          style={{
            fontSize: 13,
            color: "#cfcfcf",
            display: "flex",
            gap: 8,
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="#b49609"
            aria-hidden
            style={{ flex: "0 0 auto", marginTop: 2 }}
          >
            <path d="M12 2C8 2 5 5 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-4-3-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
          </svg>
          Serving {city.name} from our Houston office, 1737 Stebbins Dr #230A
        </span>
        <a
          href="tel:+18327321212"
          style={{
            fontSize: 14,
            color: "#ffffff",
            textDecoration: "none",
            fontWeight: 700,
            display: "flex",
            gap: 8,
            alignItems: "center",
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#b49609" aria-hidden>
            <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.6 3.6a1 1 0 0 1-.25 1z" />
          </svg>
          832-732-1212
        </a>
        <span style={{ fontSize: 13, color: "#e3d26a" }}>
          ★★★★★ <span style={{ color: "#cfcfcf" }}>4.9 (200+ Google reviews)</span>
        </span>
      </div>
      <nav aria-label={`${city.name} service pages`}>
        <Link className={hubCls} href={`/city/${city.slug}`}>
          <span>{city.name} Home</span>
          <span aria-hidden>›</span>
        </Link>
        {side.map((s) => (
          <span key={s.label} style={{ display: "contents" }}>
            <Link className={s.cls} href={s.href}>
              <span>{s.label}</span>
              <span aria-hidden>›</span>
            </Link>
            {s.open
              ? s.subs.map((x) => (
                  <Link key={x.label} className={x.cls} href={x.href}>
                    {x.label}
                  </Link>
                ))
              : null}
          </span>
        ))}
        <Link className="sbl" href={href("ServiceAreas.html")}>
          <span>All Service Areas</span>
          <span aria-hidden>›</span>
        </Link>
      </nav>
    </aside>
  );
}