import Link from "next/link";

export const metadata = {
  title: "Article identifier | BMC Medicine",
  description: "Article record for Survivor-Centred Social Work Responses to Intimate Partner Violence in Healthcare."
};
export const dynamic = "force-static";
export const dynamicParams = false;

export default function ArticleIdentifierPage() {
  return (
    <main className="doi-record">
      <div className="doi-breadcrumb">
        <Link href="/">SPRINGER NATURE Link</Link><span>›</span>
        <Link href="/journal/bmc-medicine">BMC Medicine</Link><span>›</span>
        <Link href="/articles">Articles</Link>
      </div>
      <article className="doi-record-card">
        <div className="doi-record-label">ARTICLE IDENTIFIER</div>
        <h1>LSBMC-2025-001</h1>
        <h2>Survivor-Centred Social Work Responses to Intimate Partner Violence in Healthcare: Identification, Safety Planning, Advocacy, and Coordinated Support</h2>
        <p className="doi-record-authors">Khalid Mohsen Al-Muhailib · Mishari Musallat Al-Muhailib</p>
        <div className="doi-record-rule" />
        <Link className="doi-record-link" href="/articles/survivor-centred-social-work-ipv-healthcare">
          View article <span aria-hidden="true">→</span>
        </Link>
      </article>
    </main>
  );
}
