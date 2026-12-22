import Link from "next/link";
import {notFound} from "next/navigation";
import {articles,articleSlug} from "@/data/articles";
import {Download,FileText} from "lucide-react";

export function generateStaticParams(){return articles.filter((item)=>item.identifier).map((item)=>({identifier:item.identifier!}));}
export default async function ReadArticlePage({params}:{params:Promise<{identifier:string}>}){
 const {identifier}=await params;const article=articles.find((item)=>item.identifier===identifier);if(!article||!article.pdfPath)notFound();
 const slug=articleSlug(article.title);
 return <main style={{minHeight:"100vh",background:"#fff",color:"#24383e"}}>
  <div style={{borderBottom:"4px solid #087f83",padding:"17px max(4vw,18px)",display:"flex",justifyContent:"space-between",alignItems:"center",gap:12}}><Link href="/" style={{fontSize:14,fontWeight:700,color:"#075d68",textDecoration:"none"}}>SPRINGER NATURE Link</Link><Link href={"/doi/"+identifier} style={{fontSize:13,color:"#08777c",textDecoration:"none"}}>← Article information</Link></div>
  <div style={{background:"#edf5f7",padding:"34px max(4vw,18px) 30px",borderBottom:"1px solid #dce7e9"}}><div style={{maxWidth:1160,margin:"0 auto"}}>
   <div style={{fontSize:11,fontWeight:700,letterSpacing:".15em",color:"#687f86"}}>{article.type.toUpperCase()}　·　OPEN ACCESS</div><h1 style={{fontFamily:"Georgia,serif",fontSize:"clamp(25px,3.5vw,38px)",lineHeight:1.25,maxWidth:1000,margin:"14px 0"}}>{article.title}</h1>
   <p style={{fontSize:14,color:"#526a72"}}>{article.authors}</p><div style={{fontSize:13,color:"#647b82",display:"flex",gap:16,flexWrap:"wrap",marginTop:18}}><span>Published: {article.date}</span><span>Volume {article.volume}</span><span><strong>DOI:</strong> <Link href={"/doi/"+identifier} style={{color:"#08777c",fontWeight:700,textDecoration:"underline"}}>{"10.0000/"+identifier.replace("LSBMC-","LSBMC.").replaceAll("-",".")}</Link></span></div>
   <div style={{display:"flex",gap:10,flexWrap:"wrap",marginTop:20}}><a href={article.pdfPath} download style={{display:"inline-flex",alignItems:"center",gap:9,background:"#087f83",color:"#fff",padding:"12px 18px",textDecoration:"none",fontWeight:700}}><Download size={16}/> Download PDF</a><Link href={"/articles/"+slug} style={{display:"inline-flex",alignItems:"center",gap:9,border:"1px solid #b9cbd0",color:"#28535d",padding:"11px 16px",textDecoration:"none"}}><FileText size={16}/> Article information</Link></div>
  </div></div>
  <div style={{maxWidth:1160,margin:"34px auto",padding:"0 18px",display:"grid",gridTemplateColumns:"minmax(0,1fr)",gap:28}}>
   <section><h2 style={{fontFamily:"Georgia,serif",fontSize:25,margin:"0 0 15px"}}>Abstract</h2><p style={{fontSize:15,lineHeight:1.85,color:"#465b62"}}>{article.abstract||"The abstract is available in the full manuscript."}</p></section>
   <section><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap",borderBottom:"1px solid #dce5e7",paddingBottom:12}}><h2 style={{fontFamily:"Georgia,serif",fontSize:25,margin:0}}>Full text</h2><a href={article.pdfPath} target="_blank" rel="noreferrer" style={{fontSize:13,color:"#08777c"}}><Download size={14} style={{verticalAlign:"middle"}}/> Open PDF separately</a></div>
   <p style={{fontSize:14,color:"#667a80",lineHeight:1.7}}>The complete manuscript is presented below in its original PDF format. Use the document controls to navigate pages, zoom in or print the article.</p>
   <div style={{marginTop:18,border:"1px solid #d6e0e2",background:"#f4f7f8"}}><div style={{padding:"13px 16px",fontSize:13,fontWeight:700,color:"#34545d",background:"#edf4f5"}}>Full-text article</div><iframe title="Full-text article PDF" src={article.pdfPath+"#toolbar=1&navpanes=0"} style={{display:"block",width:"100%",height:"min(1100px, 120vh)",minHeight:720,border:0,background:"#202124"}}/><div style={{padding:14}}><a href={article.pdfPath} target="_blank" rel="noreferrer" style={{color:"#08777c",fontSize:14}}>Open or download the PDF if it does not display above.</a></div></div></section>
  </div><footer style={{marginTop:60,background:"#073d4c",color:"#dce9ec",padding:"28px max(4vw,18px)",fontSize:12}}><div style={{maxWidth:1160,margin:"0 auto",display:"flex",justifyContent:"space-between",gap:18,flexWrap:"wrap"}}><span>SPRINGER NATURE Link</span><Link href={"/doi/"+identifier} style={{color:"#dce9ec"}}>DOI: {"10.0000/"+identifier.replace("LSBMC-","LSBMC.").replaceAll("-",".")}</Link><Link href={"/articles/"+slug} style={{color:"#dce9ec"}}>Article information</Link></div></footer>
 </main>;
}