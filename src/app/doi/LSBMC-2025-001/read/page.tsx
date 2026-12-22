import Link from "next/link";
import { ArrowLeft, Download, FileText } from "lucide-react";

export const metadata = {
  title: "Full article | Survivor-Centred Social Work Responses to Intimate Partner Violence",
  description: "Read the full text of the article."
};
export const dynamic = "force-static";

export default function FullArticleReader() {
  const pdf = "/articles/SocialWork2025.pdf";
  const title = "Survivor-Centred Social Work Responses to Intimate Partner Violence in Healthcare: Identification, Safety Planning, Advocacy, and Coordinated Support";
  const authors = "Khalid Mohsen Al-Muhailib, Mishari Musallat Al-Muhailib";
  return (
    <main className="bmc-reader-page">
      <div className="sn-announcement">SPRINGER NATURE Link　›　BMC Medicine　›　Article</div>
      <header className="sn-main-header"><Link href="/" className="sn-wordmark"><b>SPRINGER NATURE</b> Link</Link><Link href="/articles">Articles</Link></header>
      <nav className="sn-global-nav"><Link href="/journal-finder">Find a journal</Link><Link href="/publish">Publish with us</Link><Link href="/track-research">Track your research</Link><Link href="/articles">Search</Link></nav>
      <div className="bmc-reader-top"><div className="bmc-reader-breadcrumb"><Link href="/">Home</Link>　›　<Link href="/journal/bmc-medicine">BMC Medicine</Link>　›　<Link href="/articles">Articles</Link>　›　Full article</div><Link className="bmc-reader-back" href="/doi/LSBMC-2025-001"><ArrowLeft size={15}/> Article information</Link></div>
      <section className="bmc-reader-heading"><div className="bmc-reader-label">REVIEW　·　OPEN ACCESS</div><h1>{title}</h1><p className="bmc-reader-authors">{authors}</p><div className="bmc-reader-meta"><span>Published: 22 December 2025</span><span>Volume 1</span><span>DOI: 10.0000/LSBMC.2025.001</span></div><div className="bmc-reader-buttons"><a href={pdf} target="_blank" rel="noreferrer"><Download size={15}/> Download PDF</a><Link href="/doi/LSBMC-2025-001"><FileText size={15}/> Article information</Link></div></section>
      <div className="bmc-reader-layout"><aside className="bmc-reader-toc"><h2>In this article</h2><a href="#abstract">Abstract</a><a href="#full-text">Full text</a><a href="#pdf-version">PDF version</a><a href="#citation">How to cite</a></aside><article className="bmc-reader-article">
        <section id="abstract" className="bmc-reader-section"><h2>Abstract</h2><p>Intimate partner violence (IPV) is a complex social and health issue requiring confidential, survivor-centred and coordinated responses. This narrative review examines the role of social workers in healthcare-linked identification, first-line support, safety planning, advocacy and referral. It draws on literature and guidance published from 2018 to 2024. The evidence supports an organized response but not indiscriminate screening or assumptions that referral alone ensures safety. Social workers can provide private enquiry when appropriate, validate disclosures, assess immediate needs, develop individualized safety options, connect survivors with specialist services and maintain safe follow-up. The paper emphasizes confidentiality, autonomy, risk assessment and locally verified referral pathways.</p></section>
        <section id="full-text" className="bmc-reader-section"><h2>Full text</h2><p>The complete manuscript is presented below in its original PDF format. Use the document controls to navigate pages, zoom in or print the article.</p></section>
        <section id="pdf-version" className="bmc-reader-pdf"><div className="bmc-reader-pdf-head"><strong>Full-text article</strong><a href={pdf} target="_blank" rel="noreferrer"><Download size={14}/> Open PDF separately</a></div><iframe src={pdf+"#view=FitH"} title="Full-text research article PDF" /></section>
        <section id="citation" className="bmc-reader-section"><h2>How to cite</h2><p>{authors}. {title}. 2025. doi:10.0000/LSBMC.2025.001.</p></section>
      </article></div>
      <footer className="sn-platform-footer"><div className="sn-footer-grid"><div><h3>Discover content</h3><a>Journals A–Z</a><a>Books A–Z</a><a>Subjects A–Z</a></div><div><h3>Publish with us</h3><a>Journal finder</a><a>Publish your research</a><a>Open access publishing</a></div><div><h3>Products and services</h3><a>Our products</a><a>Librarians</a><a>Societies</a></div><div><h3>Our brands</h3><a>Springer</a><a>Nature Portfolio</a><a>BMC</a></div></div><div className="sn-footer-legal">Privacy policy　 ·　 Terms and conditions　 ·　 Accessibility statement<br/><br/><b>SPRINGER NATURE</b><br/>© 2026 Springer Nature</div></footer>
    </main>
  );
}
