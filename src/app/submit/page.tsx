"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
export default function Submit(){
 const router=useRouter();
 const [title,setTitle]=useState("");const [abstract,setAbstract]=useState("");const [type,setType]=useState("research");
 const [keywords,setKeywords]=useState("");const [cover,setCover]=useState("");const [message,setMessage]=useState("");const [busy,setBusy]=useState(false);
 async function handleSubmit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();setBusy(true);setMessage("");
  try{
   const supabase=createClient();
   const {data:{user},error:authError}=await supabase.auth.getUser();
   if(authError||!user){router.push("/login");return;}
   const manuscriptCode="BMCM-"+new Date().getFullYear()+"-"+crypto.randomUUID().slice(0,8).toUpperCase();
   const {data,error}=await supabase.from("submissions").insert({
    manuscript_code:manuscriptCode,corresponding_author_id:user.id,title,abstract,
    article_type:type,keywords:keywords.split(",").map(x=>x.trim()).filter(Boolean),
    cover_letter:cover,status:"submitted",submitted_at:new Date().toISOString()
   }).select("id").single();
   if(error)throw error;
   const {error:authorError}=await supabase.from("submission_authors").insert({
    submission_id:data.id,profile_id:user.id,full_name:user.user_metadata?.full_name||user.email||"Corresponding author",
    email:user.email||"",author_order:1,is_corresponding:true
   });
   if(authorError){setMessage("Submission was created, but author metadata needs attention: "+authorError.message);return;}
   router.push("/dashboard");
  }catch(err){setMessage(err instanceof Error?err.message:"Submission could not be saved. Check your database setup.");}
  finally{setBusy(false);}
 }
 return <><header className="topbar"><Link className="brand" href="/">BMC <span>Medicine Journal</span></Link><nav className="toplinks"><Link href="/about">About this journal</Link><Link href="/articles">Articles</Link><Link href="/authors">For authors</Link><Link href="/dashboard">Dashboard</Link></nav></header><section className="page-hero"><div className="container"><div className="tag">Author centre</div><h1>Submit your manuscript</h1><p>Start a new manuscript submission.</p></div></section><main className="container page-content"><div className="empty-note">This first connected submission step saves manuscript metadata. Secure file upload, co-author invitations and editorial checks are part of the next implementation phase.</div><form className="form" onSubmit={handleSubmit}><label>Manuscript title<input required value={title} onChange={e=>setTitle(e.target.value)} maxLength={500}/></label><label>Abstract<textarea required rows={7} value={abstract} onChange={e=>setAbstract(e.target.value)}/></label><label>Article type<select value={type} onChange={e=>setType(e.target.value)}><option value="research">Research article</option><option value="review">Review</option><option value="commentary">Commentary</option><option value="brief_report">Brief report</option></select></label><label>Keywords (comma-separated)<input value={keywords} onChange={e=>setKeywords(e.target.value)} placeholder="public health, clinical medicine"/></label><label>Cover letter<textarea rows={5} value={cover} onChange={e=>setCover(e.target.value)}/></label><button disabled={busy}>{busy?"Saving submission…":"Submit manuscript"}</button>{message&&<p role="alert" className="empty-note">{message}</p>}</form></main><footer className="footer"><div className="container"><div className="footer-bottom">Independent academic platform prototype.</div></div></footer></>;
}