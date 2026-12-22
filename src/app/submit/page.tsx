"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Submit(){
 const [email,setEmail]=useState("");
 const [notice,setNotice]=useState("");
 const showDemo=(method:string)=>{
  setNotice(method==="email"
   ? "This is a visual submission-portal prototype. Account sign-in and manuscript submission are not connected."
   : method+" sign-in is shown for design demonstration only. No external account is connected.");
 };
 return <main className="sn-submit-page">
  <header className="sn-submit-header"><Link href="/" className="sn-submit-wordmark">SPRINGER NATURE</Link></header>
  <section className="sn-submit-stage">
   <div className="sn-submit-card">
    <h1>Log in, or register a new account to continue with your submission to BMC Medicine</h1>
    <form className="sn-email-panel" onSubmit={e=>{e.preventDefault();showDemo("email");}}>
     <label htmlFor="submission-email">Email address</label>
     <input id="submission-email" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="" required/>
     <button className="sn-continue" type="submit">Continue <ArrowRight size={17}/></button>
    </form>
    <div className="sn-or">OR</div>
    <div className="sn-social-panel">
     <button className="sn-google" type="button" onClick={()=>showDemo("Google") }><span className="sn-google-icon">G</span>Continue with Google <ArrowRight size={17}/></button>
     <button className="sn-orcid" type="button" onClick={()=>showDemo("ORCID") }><span className="sn-orcid-icon">iD</span>Continue with ORCID <ArrowRight size={17}/></button>
    </div>
    {notice&&<p className="sn-submit-notice" role="status">{notice}</p>}
   </div>
  </section>
  <footer className="sn-submit-footer">
   <div className="sn-footer-links"><a href="#privacy">Your privacy choices/Manage cookies</a><a href="#accessibility">Accessibility statement</a><a href="#privacy-policy">Privacy policy</a><a href="#rights">Your US state privacy rights</a><a href="#terms">Terms and conditions</a><a href="#help">Help and support</a><a href="#cancel">Cancel contracts here</a></div>
   <div className="sn-footer-brand">SPRINGER NATURE</div><div className="sn-copyright">© 2026 Springer Nature</div>
  </footer>
 </main>;
}
