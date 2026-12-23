import Link from "next/link";
import {notFound} from "next/navigation";
import {articles,articleSlug} from "@/data/articles";
import {ArrowRight,FileText} from "lucide-react";

export function generateStaticParams(){return articles.filter((item)=>item.identifier).map((item)=>({identifier:item.identifier!}));}
export default async function IdentifierPage({params}:{params:Promise<{identifier:string}>}){
 const {identifier}=await params;const article=articles.find((item)=>item.identifier===identifier);if(!article)notFound();
 const slug=articleSlug(article.title);
 return <main style={{minHeight:"100vh",background:"#f5f8fa",color:"#173b4a"}}>
  <div style={{background:"#fff",borderBottom:"4px solid #087f83",padding:"18px max(5vw,22px)",fontSize:14}}><Link href="/" style={{color:"#075d68",textDecoration:"none",fontWeight:700}}>SPRINGER NATURE Link</Link><span style={{color:"#81939a"}}>　›　</span><Link href="/journal/bmc-medicine" style={{color:"#075d68"}}>BMC Medicine</Link><span style={{color:"#81939a"}}>　›　Article identifier</span></div>
  <div style={{maxWidth:1040,margin:"54px auto",padding:"0 22px"}}><div style={{background:"#fff",borderTop:"5px solid #087f83",padding:"clamp(26px,5vw,54px)",boxShadow:"0 8px 30px rgba(20,55,70,.08)"}}>
   <div style={{fontSize:12,fontWeight:700,letterSpacing:".14em",color:"#647b83",textTransform:"uppercase"}}>Article identifier</div><h1 style={{fontSize:"clamp(28px,4vw,42px)",fontWeight:650,margin:"14px 0 24px",color:"#173b4a"}}>{identifier}</h1>
   <h2 style={{fontSize:"clamp(20px,2.8vw,28px)",lineHeight:1.35,margin:"0 0 20px",color:"#1b3038"}}>{article.title}</h2><p style={{fontSize:15,color:"#526a72",lineHeight:1.7,margin:"0 0 9px"}}>{article.authors}</p>
   <div style={{display:"flex",gap:18,flexWrap:"wrap",fontSize:13,color:"#657b82",marginTop:18}}><span>{article.type}</span><span>{article.date}</span><span>Volume {article.volume}</span><span>Open access</span><span>DOI: <Link href={"/doi/"+identifier} style={{color:"#08777c",fontWeight:700,textDecoration:"underline"}}>{article.doi||identifier}</Link></span></div>
   <div style={{marginTop:30,display:"flex",gap:12,flexWrap:"wrap"}}><Link href={"/doi/"+identifier+"/read"} style={{display:"inline-flex",alignItems:"center",gap:10,background:"#087f83",color:"#fff",padding:"14px 22px",fontWeight:700,textDecoration:"none",borderRadius:2}}>View article <ArrowRight size={17}/></Link><Link href={"/articles/"+slug} style={{display:"inline-flex",alignItems:"center",gap:9,border:"1px solid #b8c9cd",color:"#24505a",padding:"13px 18px",textDecoration:"none",borderRadius:2}}><FileText size={16}/> Article information</Link></div>
  </div><div style={{marginTop:18,fontSize:13,color:"#71848a"}}><Link href="/articles" style={{color:"#08777c"}}>All articles</Link></div></div>
 </main>;
}