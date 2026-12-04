import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Menu, X, Plus, Minus } from 'lucide-react';
import { Journey, ReferenceHero } from './components/Journey';
import { SERVICES } from './data/content';
import brand from './assets/logo/teranga-labs-logo.svg';

const routes = [['Expertises','/expertises'],['Studio','/studio']];
const disciplines = [...SERVICES, { id:'data',title:'Data & automatisation', details:'Relier vos outils, rendre vos données lisibles et automatiser les tâches qui ralentissent vos équipes.',deliverables:['Cartographie des flux','Tableaux de bord','Automatisation des processus']}];
const path = location.pathname.replace(/\/+$/, '') || '/';
const mail = 'contact@terangalabs.com';

function Header() {
  const [open,setOpen] = useState(false);
  const toggle = useRef(null);
  useEffect(()=>{
    if (!open) return;
    function close(e) { if(e.key==='Escape'){ setOpen(false); toggle.current.focus(); } }
    window.addEventListener('keydown',close);
    return ()=>window.removeEventListener('keydown',close);
  },[open]);
  return <header className="topbar"><a href="/" className="brand" aria-label="Téranga Labs, accueil"><img src={brand} alt="Téranga Labs"/></a>
    <button ref={toggle} className="menu-toggle" aria-expanded={open} aria-controls="navigation" onClick={()=>setOpen(!open)}>{open?'Fermer':'Menu'} {open?<X size={18}/>:<Menu size={18}/>}</button>
    <nav id="navigation" aria-label="Navigation principale" className={open?'opened':''}>{routes.map(([name,url])=><a key={url} aria-current={path===url?'page':undefined} href={url}>{name}</a>)}<a className="nav-contact" href="/contact">Contact <ArrowUpRight size={16}/></a></nav>
  </header>;
}
function Footer(){return <footer><a className="footer-logo" href="/">Téranga <i>Labs.</i></a><span>Dakar, Sénégal</span><a href={'mailto:'+mail}>{mail}</a></footer>;}
function Next({label='Un projet en tête ?',href='/contact',cta='Parlons-en'}){return <aside className="next"><p className="eyebrow">{label}</p><a href={href}>{cta}<ArrowUpRight/></a></aside>;}
function Intro({label,first,last,body}){return <div className="editorial-head"><p className="eyebrow"><i/>{label}</p><h1>{first} <em>{last}</em></h1>{body&&<p className="lead">{body}</p>}</div>;}
function ServicesList(){const [active,setActive]=useState(0);return <section className="split section-pad" id="disciplines"><div><p className="eyebrow"><i/> Savoir-faire</p><h2>Nos <em>expertises.</em></h2></div><div>{disciplines.map((s,i)=><article className="service" key={s.id}><h3><button aria-expanded={active===i} aria-controls={s.id} onClick={()=>setActive(active===i?-1:i)}>{s.title}{active===i?<Minus/>:<Plus/>}</button></h3><div id={s.id} hidden={active!==i}><p>{s.details}</p><ul>{s.deliverables.map(d=><li key={d}>{d}</li>)}</ul><a className="text-link" href={'/contact?service='+encodeURIComponent(s.title)}>Discuter de ce besoin <ArrowUpRight size={16}/></a></div></article>)}</div></section>;}
function Home(){return <><Journey/><section id="explorer" className="chapters"><a href="/studio" className="studio-link"><span>Notre studio</span><strong>Découvrir<br/>Téranga Labs.</strong><ArrowUpRight/></a><a href="/expertises" className="skills-link"><span>Nos expertises</span><strong>Du design au<br/>développement.</strong><ArrowUpRight/></a></section><Next/></>;}
function Expertises(){return <><ReferenceHero type="expertises"/><ServicesList/><Next/></>;}
const steps=[['Écouter','Comprendre qui utilisera le produit, dans quelles conditions et pour accomplir quelle tâche.'],['Dessiner','Mettre un prototype entre vos mains. Le tester ensemble avant de figer les écrans et les parcours.'],['Construire','Développer, vérifier sur les appareils concernés et accompagner la mise en ligne.']];
function Studio(){return <><ReferenceHero type="studio"/><section className="split section-pad"><div><p className="eyebrow"><i/> Notre méthode</p><h2>Du terrain <em>à l’écran.</em></h2></div><div>{steps.map(([title,copy])=><article key={title} className="method"><h3>{title}</h3><p>{copy}</p></article>)}</div></section><Next/></>;}
function Contact(){const initial=new URLSearchParams(location.search).get('service');const [draft,setDraft]=useState('');function prepare(e){e.preventDefault();const f=new FormData(e.currentTarget);setDraft('mailto:'+mail+'?subject='+encodeURIComponent(f.get('service')+' — '+f.get('name'))+'&body='+encodeURIComponent(f.get('message')+'\n\n'+f.get('name')+'\n'+f.get('email')));}
return <section className="contact-page"><div><Intro label="Contact · Téranga Labs" first="Parlons" last="projet." body="Une idée, un besoin précis ou une question ? Écrivez-nous depuis votre messagerie."/><a className="text-link" href={'mailto:'+mail}>{mail} <ArrowUpRight size={16}/></a></div><form onSubmit={prepare} onChange={()=>setDraft('')}><label>Votre nom<input name="name" autoComplete="name" required/></label><label>Adresse e-mail<input type="email" name="email" autoComplete="email" required/></label><label>Votre besoin<select name="service" defaultValue={disciplines.some(s=>s.title===initial)?initial:'Autre projet'}>{disciplines.map(s=><option key={s.id}>{s.title}</option>)}<option>Autre projet</option></select></label><label>Quelques mots sur le projet<textarea name="message" required rows="3"/></label>{draft?<div role="status"><a className="pill dark" href={draft}>Ouvrir le brouillon e-mail <ArrowUpRight size={16}/></a><p>Finalisez l’envoi dans votre messagerie.</p></div>:<button className="pill dark" type="submit">Préparer mon e-mail <ArrowRight size={16}/></button>}</form></section>;}
export default function App(){let page,title;
if(path==='/'){page=<Home/>;title='Studio numérique à Dakar';}
else if(path==='/expertises'){page=<Expertises/>;title='Expertises';}
else if(path==='/studio'){page=<Studio/>;title='Studio';}

else if(path==='/contact'){page=<Contact/>;title='Parlons projet';}

else {page=<Next label="Page introuvable" href="/" cta="Retour à l’accueil"/>;title='Page introuvable';}
useEffect(()=>{document.title=title+' — Téranga Labs';},[title]);
return <><a href="#contenu" className="skip">Aller au contenu</a><Header/><main id="contenu">{page}</main><Footer/></>;}


