"use client";
import Link from "next/link";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
export default function RegisterPage(){
 const [name,setName]=useState("");const [email,setEmail]=useState("");const [password,setPassword]=useState("");
 const [message,setMessage]=useState("");const [busy,setBusy]=useState(false);
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();setBusy(true);setMessage("");
  try{const supabase=createClient();const {error}=await supabase.auth.signUp({email,password,options:{data:{full_name:name},emailRedirectTo:(process.env.NEXT_PUBLIC_SITE_URL||window.location.origin)+"/auth/callback"}});if(error)throw error;setMessage("Registration received. Check your email to confirm your address. New accounts receive the author role.");}
  catch(err){setMessage(err instanceof Error?err.message:"Unable to register.");}
  finally{setBusy(false);}
 }
 return <><header className="topbar"><Link className="brand" href="/">BMC <span>Medicine Journal</span></Link><nav className="toplinks"><Link href="/articles">Articles</Link><Link href="/login">Sign in</Link></nav></header><section className="page-hero"><div className="container"><div className="tag">Researcher account</div><h1>Create an account</h1><p>Register to access author services.</p></div></section><main className="container page-content"><form className="form" onSubmit={submit}><label>Full name<input required value={name} onChange={e=>setName(e.target.value)} autoComplete="name"/></label><label>Email address<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email"/></label><label>Password<input type="password" required minLength={8} value={password} onChange={e=>setPassword(e.target.value)} autoComplete="new-password"/></label><button disabled={busy}>{busy?"Creating…":"Create account"}</button>{message&&<p role="status" className="empty-note">{message}</p>}</form><p style={{fontSize:13,marginTop:20}}>Already registered? <Link className="textlink" href="/login">Sign in</Link></p></main><footer className="footer"><div className="container"><div className="footer-bottom">Independent journal platform prototype.</div></div></footer></>;
}