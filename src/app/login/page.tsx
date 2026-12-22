"use client";
import Link from "next/link";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
export default function LoginPage(){
 const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
 const [message,setMessage]=useState(""); const [busy,setBusy]=useState(false);
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();setBusy(true);setMessage("");
  try{const supabase=createClient();const {error}=await supabase.auth.signInWithPassword({email,password});if(error)throw error;window.location.assign("/dashboard");}
  catch(err){setMessage(err instanceof Error?err.message:"Unable to sign in.");}
  finally{setBusy(false);}
 }
 return <><header className="topbar"><Link className="brand" href="/">BMC <span>Medicine Journal</span></Link><nav className="toplinks"><Link href="/articles">Articles</Link><Link href="/authors">For authors</Link></nav></header><section className="page-hero"><div className="container"><div className="tag">Account centre</div><h1>Sign in</h1><p>Access your journal workspace.</p></div></section><main className="container page-content"><form className="form" onSubmit={submit}><label>Email address<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email"/></label><label>Password<input type="password" required value={password} onChange={e=>setPassword(e.target.value)} autoComplete="current-password"/></label><button disabled={busy}>{busy?"Signing in…":"Sign in"}</button>{message&&<p role="alert" style={{color:"#a32626"}}>{message}</p>}</form><p style={{fontSize:13,marginTop:20}}>New researcher? <Link className="textlink" href="/register">Create an account</Link></p></main><footer className="footer"><div className="container"><div className="footer-bottom">Independent journal platform prototype.</div></div></footer></>;
}