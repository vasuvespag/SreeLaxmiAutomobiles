import Link from 'next/link';
import {ArrowRight,Boxes,Receipt,ShieldCheck,Wrench,IndianRupee,Package,Users} from 'lucide-react';

export default function Home(){
 const tiles=[{name:'Sales & invoices',icon:Receipt},{name:'Inventory',icon:Boxes},{name:'Workshop',icon:Wrench},{name:'Finance',icon:IndianRupee},{name:'Customers',icon:Users},{name:'Secure access',icon:ShieldCheck}];
 return <main style={{minHeight:'100vh',background:'#09090b',padding:'26px 6vw',color:'#fafafa'}}>
  <header style={{display:'flex',alignItems:'center',justifyContent:'space-between',maxWidth:1240,margin:'auto',borderBottom:'1px solid #27272a',paddingBottom:18}}>
   <div style={{display:'flex',alignItems:'center',gap:11}}>
    <div className="brand-mark">SL</div>
    <div><div className="brand-name">SREE LAXMI AUTOMOBILES</div><div className="brand-sub">BUSINESS MANAGEMENT</div></div>
   </div>
   <Link href="/login" className="btn">Staff login <ArrowRight size={15}/></Link>
  </header>
  <section style={{maxWidth:1240,margin:'90px auto 0',display:'grid',gridTemplateColumns:'1.08fr .92fr',gap:65,alignItems:'center'}}>
   <div>
    <div className="eyebrow">YOUR AUTOMOTIVE BUSINESS · CONNECTED</div>
    <h1 style={{fontFamily:'Cabinet Grotesk',fontSize:'clamp(42px,5.8vw,72px)',lineHeight:1.02,letterSpacing:-2.5,margin:'14px 0 20px'}}>Every part of your business.<br/><span style={{color:'#facc15'}}>One workspace.</span></h1>
    <p style={{fontSize:14,lineHeight:1.9,color:'#a1a1aa',maxWidth:550}}>A focused operating workspace for sales, inventory, purchasing, workshop services, finance and customer relationships at Sree Laxmi Automobiles.</p>
    <div style={{display:'flex',gap:11,marginTop:28,flexWrap:'wrap'}}>
     <Link className="btn" href="/login">Open business workspace <ArrowRight size={15}/></Link>
     <Link className="btn secondary" href="/enquiry">Send an enquiry</Link>
    </div>
   </div>
   <div className="panel" style={{padding:22,background:'#141417',transform:'rotate(1deg)'}}>
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:20}}>
     <strong style={{fontFamily:'Cabinet Grotesk',fontSize:15}}>Business workspace</strong><span className="pill active">CONNECTED</span>
    </div>
    <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:9}}>
     {tiles.map(({name,icon:Icon})=><div key={name} className="stat-card" style={{background:'#1c1c20',padding:15}}>
      <div className="stat-icon"><Icon size={17}/></div><div style={{fontSize:11,fontWeight:700,marginTop:12}}>{name}</div>
     </div>)}
    </div>
    <div style={{height:5,background:'#27272a',borderRadius:8,marginTop:18}}><div style={{width:'100%',height:5,background:'#facc15',borderRadius:8}}/></div>
    <div style={{fontSize:9,color:'#71717a',marginTop:8}}>SALES · STOCK · WORKSHOP · ACCOUNTS</div>
   </div>
  </section>
  <footer style={{maxWidth:1240,margin:'100px auto 0',borderTop:'1px solid #27272a',paddingTop:17,fontSize:9,color:'#71717a',letterSpacing:'.5px'}}>© {new Date().getFullYear()} SREE LAXMI AUTOMOBILES</footer>
 </main>;
}
