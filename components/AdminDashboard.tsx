 "use client";
import { useEffect, useState } from "react";
import { createSupabaseBrowser } from "@/lib/supabase-browser";

type Lead = { id: string; created_at: string; name: string; phone: string; email: string | null; location: string; interest: string; message: string | null; };
export default function AdminDashboard() {
  const [email,setEmail] = useState(""); const [password,setPassword] = useState("");
  const [user,setUser] = useState<any>(null); const [leads,setLeads] = useState<Lead[]>([]);
  const [error,setError] = useState(""); const [loading,setLoading] = useState(false);
  const supabase = createSupabaseBrowser();
  useEffect(()=>{ supabase.auth.getUser().then(({data})=>setUser(data.user)); },[]);
  async function signIn(e: React.FormEvent) { e.preventDefault(); setLoading(true); setError(""); const {data,error}=await supabase.auth.signInWithPassword({email,password}); if(error)setError(error.message); else setUser(data.user); setLoading(false); }
  async function loadLeads() { setLoading(true); setError(""); const {data,error}=await supabase.from("leads").select("id,created_at,name,phone,email,location,interest,message").order("created_at",{ascending:false}).limit(200); if(error)setError(error.message); else setLeads(data as Lead[]); setLoading(false); }
  useEffect(()=>{if(user)loadLeads();},[user]);
  async function signOut(){await supabase.auth.signOut();setUser(null);setLeads([]);}
  if(!user) return <main className="admin-shell"><div className="admin-card"><a className="brand" href="/"><span className="brand-mark">DE</span><span>DHIMAN <b>ENTERPRISES</b><small>ADMIN</small></span></a><h1>Lead dashboard</h1><p>Sign in with an authorised administrator account.</p><form onSubmit={signIn} className="lead-form"><label>Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></label><button className="button button-dark" disabled={loading}>Sign in</button><p className="form-status">{error}</p></form><a href="/">← Back to website</a></div></main>;
  return <main className="admin-shell"><div className="admin-content"><div className="admin-top"><div><span className="eyebrow">DHIMAN ENTERPRISES</span><h1>Enquiries</h1><p>Website leads · Latest 200</p></div><div className="admin-actions"><button className="button button-dark" onClick={loadLeads}>Refresh</button><button className="button button-outline" onClick={signOut}>Sign out</button></div></div>{error&&<p className="admin-error">{error}</p>}{loading?<p>Loading…</p>:<div className="lead-list">{leads.map(l=><article className="lead-item" key={l.id}><div className="lead-item-head"><b>{l.name}</b><time>{new Date(l.created_at).toLocaleString("en-IN")}</time></div><div className="lead-meta"><span>{l.interest}</span><span>{l.location}</span></div><p><a href={`tel:${l.phone}`}>{l.phone}</a>{l.email&&<> · <a href={`mailto:${l.email}`}>{l.email}</a></>}</p>{l.message&&<p>{l.message}</p>}<a className="text-link" href={`https://wa.me/${l.phone.replace(/\D/g,"")}`} target="_blank" rel="noreferrer">Open WhatsApp ↗</a></article>)}{!leads.length&&<p>No enquiries yet.</p>}</div>}<a href="/">← View website</a></div></main>;
}