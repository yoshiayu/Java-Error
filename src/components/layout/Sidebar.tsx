import Link from "next/link";

const links = [
  { href: "/", label: "トップ" },
  { href: "/create", label: "エラー登録" },
  { href: "/errors", label: "エラー一覧" }
];

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brandBlock">
        <span className="brandMark">JER</span>
        <strong>Resolver</strong>
      </div>
      <nav className="sideNav" aria-label="メインナビゲーション">
        {links.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="sideNote">
        <strong>対応領域</strong>
        <span>Java / Spring Boot / DB / Build Tool</span>
      </div>
    </aside>
  );
}
