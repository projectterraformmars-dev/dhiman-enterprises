"use client"; import Link from "next/link";
import LeadForm from "@/components/LeadForm";

const furniture = [
  ["Beds & Bedroom", "Beds, bedside tables and bedroom furniture", "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1100&q=85"],
  ["Sofas & Living", "Sofas, lounge seating and living room pieces", "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1100&q=85"],
  ["Dining", "Dining tables, chairs and family spaces", "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1100&q=85"],
  ["Storage & Wardrobes", "Wardrobes and practical storage solutions", "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1100&q=85"]
];
const interiors = [
  ["Complete Home Interiors", "A considered approach to cohesive spaces", "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=85"],
  ["Modular Kitchens", "Functional kitchen planning and finishes", "https://images.unsplash.com/photo-1600489000022-c2086d79f9d4?auto=format&fit=crop&w=1100&q=85"],
  ["Bedroom Interiors", "Comfort-led bedroom layouts and details", "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1100&q=85"],
  ["Living Room Design", "Welcoming living spaces for everyday life", "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85"]
];

function CategoryCard({ item, type }: { item: string[]; type: string }) {
  return <a className="category-card" href={`#enquiry`} onClick={() => { if (typeof window !== "undefined") sessionStorage.setItem("leadInterest", `${type}: ${item[0]}`); }}>
    <div className="category-image" style={{ backgroundImage: `url("${item[2]}")` }} />
    <div className="category-copy"><span className="eyebrow">{type}</span><h3>{item[0]}</h3><p>{item[1]}</p><span className="text-link">Enquire about this <b>↗</b></span></div>
  </a>;
}

export default function Home() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com";
  const schema = {
    "@context": "https://schema.org", "@type": "LocalBusiness", name: "Dhiman Enterprises",
    description: "Furniture and interior design enquiries in Palampur, Himachal Pradesh.",
    address: { "@type": "PostalAddress", addressLocality: "Palampur", addressRegion: "Himachal Pradesh", addressCountry: "IN" },
    areaServed: [{ "@type": "City", name: "Palampur" }, { "@type": "AdministrativeArea", name: "Kangra district" }],
    url: siteUrl
  };
  return <main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <header className="site-header"><Link href="/" className="brand"><span className="brand-mark">DE</span><span>DHIMAN <b>ENTERPRISES</b><small>FURNITURE · INTERIORS</small></span></Link><nav><a href="#furniture">Furniture</a><a href="#interiors">Interior Design</a><a href="#about">About</a></nav><a className="header-cta" href="#enquiry">Get a Consultation <span>↗</span></a></header>
    <section className="hero">
      <div className="hero-copy"><span className="eyebrow light">PALAMPUR · HIMACHAL PRADESH</span><h1>Spaces that feel<br/><em>like yours.</em></h1><p>Thoughtful furniture and interior solutions for the way you live. Tell us what you have in mind — let's make it happen.</p><div className="hero-actions"><a className="button button-light" href="#choose">Explore what we do <span>↓</span></a><a className="hero-text-link" href="#enquiry">Talk to our team ↗</a></div><div className="hero-note"><span className="dot"/> Serving Palampur and nearby communities</div></div>
      <div className="hero-image"><div className="hero-image-label"><span>01 / 02</span><b>Designed around living.</b></div></div>
    </section>
    <section className="intro section" id="choose"><div><span className="eyebrow">A GOOD PLACE TO START</span><h2>What are you<br/>looking for?</h2></div><p className="intro-text">Whether you're choosing a single statement piece or planning a complete space, start with what you need. We'll help you take it from there.</p><div className="choice-grid"><a href="#furniture" className="choice-card"><span>01</span><div><h3>Furniture</h3><p>Find the pieces that make a house feel like home.</p></div><b>↗</b></a><a href="#interiors" className="choice-card"><span>02</span><div><h3>Interior Design</h3><p>Bring rooms and whole-home ideas together.</p></div><b>↗</b></a></div></section>
    <section className="section catalogue" id="furniture"><div className="section-heading"><div><span className="eyebrow">01 / FURNITURE</span><h2>Pieces for<br/><em>everyday living.</em></h2></div><p>Explore furniture categories and tell us what you're looking for. We'll get back to you with the next steps.</p></div><div className="category-grid">{furniture.map((x) => <CategoryCard key={x[0]} item={x} type="FURNITURE"/> )}</div></section>
    <section className="interior-section" id="interiors"><div className="section interior-inner"><div className="section-heading"><div><span className="eyebrow light">02 / INTERIOR DESIGN</span><h2>Make room for<br/><em>better living.</em></h2></div><p>From a single room to a complete home, share your vision and start a conversation about your space.</p></div><div className="category-grid">{interiors.map((x) => <CategoryCard key={x[0]} item={x} type="INTERIORS"/> )}</div></div></section>
    <section className="about section" id="about"><div className="about-image"/><div className="about-copy"><span className="eyebrow">A LOCAL BUSINESS</span><h2>Rooted in the<br/><em>place we call home.</em></h2><p>Dhiman Enterprises is based in Palampur, Himachal Pradesh. We help people explore furniture and interior possibilities for their homes and spaces.</p><p>Have a project in mind? Tell us a little about it. Our team will connect with you to understand your requirements.</p><a className="text-link" href="#enquiry">Start a conversation <b>↗</b></a></div></section>
    <section className="enquiry-section" id="enquiry"><div className="enquiry-intro"><span className="eyebrow light">LET'S TALK</span><h2>Your space.<br/><em>Your ideas.</em></h2><p>Share a few details and our team can reach out to discuss your furniture or interior requirements.</p><div className="contact-note"><span>BASED IN</span><b>Palampur, Himachal Pradesh</b></div></div><div className="form-panel"><LeadForm/></div></section>
    <footer className="footer"><Link href="/" className="brand brand-footer"><span className="brand-mark">DE</span><span>DHIMAN <b>ENTERPRISES</b><small>FURNITURE · INTERIORS</small></span></Link><p>Furniture & interior enquiries<br/>Palampur, Himachal Pradesh, India</p><div><a href="#furniture">Furniture</a><a href="#interiors">Interior Design</a><a href="#enquiry">Enquire</a><Link href="/privacy">Privacy</Link><Link href="/admin">Admin</Link></div><small>© {new Date().getFullYear()} Dhiman Enterprises. All rights reserved.</small></footer>
  </main>;
}
