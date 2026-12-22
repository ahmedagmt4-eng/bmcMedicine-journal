import Link from "next/link";
export const metadata = { title: "LSBMC-2025-001 | Article record", description: "Article record and full-text details for the LSBMC project." };
export const dynamic = "force-static";
export const dynamicParams = false;
export default function ArticleDoiLandingPage() {
  return (
    <main style={{maxWidth:900,margin:"48px auto",padding:"0 22px",fontFamily:"Arial,sans-serif",color:"#243746"}}>
      <div style={{fontSize:13,color:"#52727c",marginBottom:24}}>SPRINGER NATURE Link　›　BMC Medicine　›　Article identifier</div>
      <div style={{borderTop:"4px solid #087b83",background:"#f1f7fb",padding:"28px 24px"}}>
        <div style={{fontSize:13,letterSpacing:1,color:"#56717a",fontWeight:700}}>ARTICLE IDENTIFIER</div>
        <h1 style={{fontSize:30,margin:"12px 0",color:"#153f50"}}>LSBMC-2025-001</h1>
        <p style={{fontSize:16,lineHeight:1.7}}>Survivor-Centred Social Work Responses to Intimate Partner Violence in Healthcare: Identification, Safety Planning, Advocacy, and Coordinated Support</p>
        <p style={{fontSize:14,lineHeight:1.6}}>Authors: Khalid Mohsen Al-Muhailib, Mishari Musallat Al-Muhailib</p>
        <Link href="/articles/survivor-centred-social-work-ipv-healthcare" style={{display:"inline-block",marginTop:14,background:"#087b83",color:"white",padding:"13px 20px",borderRadius:3,textDecoration:"none",fontWeight:700}}>View full article details　→</Link>
      </div>
      <p style={{fontSize:12,color:"#667780",marginTop:22}}>This is an internal identifier used by this independent website project. It is not a registered DOI and does not indicate formal publication or endorsement by Springer Nature or BMC Medicine.</p>
    </main>
  );
}
