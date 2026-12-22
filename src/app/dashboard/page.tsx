import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
export default async function Dashboard(){
 const supabase=await createClient();
 const {data:{user}}=await supabase.auth.getUser();
 if(!user) redirect("/login");
 const {data:profile}=await supabase.from("profiles").select("full_name,role").eq("id",user.id).maybeSingle();
 let q=supabase.from("submissions").select("id,manuscript_code,title,status,updated_at").order("updated_at",{ascending:false}).limit(30);
 if(profile?.role==="author") q=q.eq("corresponding_author_id",user.id);
 const {data:rows,error}=await q;
 return <><header className="topbar"><Link className="brand" href="/">BMC <span>Medicine Journal</span></Link><nav className="toplinks"><Link href="/articles">Articles</Link><Link href="/submit">New submission</Link><form action="/auth/signout" method="post"><button style={{border:0,background:"none",color:"#006477",fontWeight:700}}>Sign out</button></form></nav></header><section className="page-hero"><div className="container"><div className="tag">{profile?.role||"author"} workspace</div><h1>Welcome{profile?.full_name?", "+profile.full_name:""}</h1><p>Manage your journal activity and manuscripts.</p></div></section><main className="container page-content"><div className="section-head"><h2>Submissions</h2><Link className="primary" href="/submit">New submission →</Link></div>{error?<div className="empty-note">Could not load submissions. Confirm that the database schema has been installed in Supabase.</div>:!rows?.length?<div className="empty-note">No submissions are linked to this account yet.</div>:rows.map(s=><article key={s.id} className="article-card" style={{padding:18,marginBottom:14}}><div className="tag">{s.manuscript_code} · {s.status.replaceAll("_"," ")}</div><h3>{s.title}</h3><div className="meta">Updated {new Date(s.updated_at).toLocaleDateString()}</div></article>)}</main><footer className="footer"><div className="container"><div className="footer-bottom">Signed in as {user.email}.</div></div></footer></>;
}