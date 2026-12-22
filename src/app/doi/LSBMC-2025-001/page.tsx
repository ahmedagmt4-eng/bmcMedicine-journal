import Link from "next/link";
import { Download, ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Survivor-Centred Social Work Responses to Intimate Partner Violence in Healthcare",
  description: "Article details, abstract, authors and full-text PDF."
};
export const dynamic = "force-static";

export default function ArticleDoiLandingPage() {
  const title = "Survivor-Centred Social Work Responses to Intimate Partner Violence in Healthcare: Identification, Safety Planning, Advocacy, and Coordinated Support";
  const authors = "Khalid Mohsen Al-Muhailib, Mishari Musallat Al-Muhailib";
  const abstract = "Intimate partner violence (IPV) is a complex social and health issue requiring confidential, survivor-centred and coordinated responses. This narrative review examines the role of social workers in healthcare-linked identification, first-line support, safety planning, advocacy and referral. It draws on literature and guidance published from 2018 to 2024. The evidence supports an organized response but not indiscriminate screening or assumptions that referral alone ensures safety. Social workers can provide private enquiry when appropriate, validate disclosures, assess immediate needs, develop individualized safety options, connect survivors with specialist services and maintain safe follow-up. The paper emphasizes confidentiality, autonomy, risk assessment and locally verified referral pathways.";
  const pdf = "/articles/SocialWork2025.pdf";

  return (
    <main className="bmc-articles-page">
      <div className="sn-announcement">SPRINGER NATURE Link　›　BMC Medicine　›　Articles</div>
      <header className="sn-main-header">
        <Link href="/" className="sn-wordmark"><b>SPRINGER NATURE</b> Link</Link>
        <Link href="/articles">Articles</Link>
      </header>
      <nav className="sn-global-nav">
        <Link href="/journal-finder">Find a journal</Link>
        <Link href="/publish">Publish with us</Link>
        <Link href="/track-research">Track your research</Link>
        <Link href="/articles">Search</Link>
      </nav>
      <section className="bmc-journal-banner">
        <div className="bmc-banner-inner">
          <div className="bmc-cover-placeholder">BMC<br/><strong>Medicine</strong></div>
          <div className="bmc-banner-title">
            <div className="bmc-breadcrumb"><Link href="/">Home</Link>　›　<Link href="/journal/bmc-medicine">BMC Medicine</Link>　›　<Link href="/articles">Articles</Link></div>
            <h1><Link href="/journal/bmc-medicine">BMC Medicine</Link></h1>
            <span>Publishing model</span><b>Open access</b>
            <div className="bmc-banner-actions"><Link href="/submit">Submit your manuscript　→</Link><Link href="/articles">All articles</Link></div>
          </div>
          <div className="bmc-brand-mark">◩ BMC</div>
        </div>
      </section>
      <div className="bmc-institution">BMC Medicine　 |　 Article details</div>
      <nav className="bmc-journal-tabs"><Link href="/about">About this journal　⌄</Link><Link className="active" href="/articles">Articles　⌄</Link><Link href="/authors">For authors　⌄</Link><Link href="/updates">Journal updates</Link></nav>
      <div className="bmc-detail-content">
        <div className="bmc-detail-back"><Link href="/articles"><ArrowLeft size={15}/> Back to all articles</Link><span>Review　·　Open access</span></div>
        <div className="bmc-detail-grid">
          <article className="bmc-detail-main">
            <div className="bmc-detail-kicker">REVIEW　|　OPEN ACCESS</div>
            <h1>{title}</h1>
            <p className="bmc-detail-authors">{authors}</p>
            <div className="bmc-detail-meta"><span>Published: 22 December 2025</span><span>Volume 1</span></div>
            <div className="bmc-detail-section">
              <h2>Article identifier</h2>
              <p className="bmc-citation">DOI: <strong>10.0000/LSBMC.2025.001</strong></p>
            </div>
            <div className="bmc-detail-actions"><Link href="/doi/LSBMC-2025-001/read"><ArrowLeft size={15}/> Read full article</Link><a href={pdf} target="_blank" rel="noreferrer"><Download size={15}/> Download PDF</a></div>
            <section className="bmc-detail-section"><h2>Abstract</h2><p>{abstract}</p></section>
            <section className="bmc-detail-section"><h2>Article information</h2><dl className="bmc-article-dl"><div><dt>Article type</dt><dd>Review</dd></div><div><dt>Publication date</dt><dd>22 December 2025</dd></div><div><dt>Volume</dt><dd>1</dd></div><div><dt>DOI</dt><dd>10.0000/LSBMC.2025.001</dd></div></dl></section>
            <section className="bmc-detail-section"><h2>How to cite</h2><p className="bmc-citation">{authors}. {title}. 2025. doi:10.0000/LSBMC.2025.001.</p></section>
          </article>
          <aside className="bmc-detail-aside">
            <div className="bmc-aside-card"><h3>Access this article</h3><p>Open the full paper in the article reading view.</p><Link href="/doi/LSBMC-2025-001/read">Read full article　→</Link><a href={pdf} target="_blank" rel="noreferrer"><Download size={15}/> Download PDF</a></div>
            <div className="bmc-aside-card"><h3>Explore more</h3><Link href="/articles">All articles</Link><Link href="/collections">Collections</Link><Link href="/volumes-issues">Volumes and issues</Link></div>
          </aside>
        </div>
      </div>
      <footer className="sn-platform-footer"><div className="sn-footer-grid"><div><h3>Discover content</h3><a>Journals A–Z</a><a>Books A–Z</a><a>Subjects A–Z</a></div><div><h3>Publish with us</h3><a>Journal finder</a><a>Publish your research</a><a>Open access publishing</a></div><div><h3>Products and services</h3><a>Our products</a><a>Librarians</a><a>Societies</a></div><div><h3>Our brands</h3><a>Springer</a><a>Nature Portfolio</a><a>BMC</a></div></div><div className="sn-footer-legal">Privacy policy　 ·　 Terms and conditions　 ·　 Accessibility statement<br/><br/><b>SPRINGER NATURE</b><br/>© 2026 Springer Nature</div></footer>
    </main>
  );
}
