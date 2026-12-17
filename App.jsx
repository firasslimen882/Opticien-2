import {useEffect,useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {BrowserRouter,Routes,Route,Link,NavLink,useLocation} from 'react-router-dom'
import * as d from './data.js'
import './style.css'
const Img=({p,alt='',...r})=><img src={'/upload/'+p} alt={alt} loading="lazy" onError={e=>{e.currentTarget.onerror=null;e.currentTarget.src='https://www.defneoptik.com.tr/upload/'+p}} {...r}/>
const Head=({children})=><h1 className="head">{children}</h1>
function Services({n}){return <div className="grid">{d.services.slice(0,n).map(s=><article className="glass card" key={s.t}><Img p={s.i} width="48"/><h3>{s.t}</h3><p>{s.d}</p></article>)}</div>}
function Team(){return <section><h2>Uzman Ekibimiz</h2><div className="grid">{d.team.map(([n,p])=><article className="glass card" key={n}><Img p={p} alt={n} className="photo"/><h3>{n}</h3><p>Kurucu<br/><a href="mailto:info@defneoptik.com.tr">info@defneoptik.com.tr</a><br/><a href="tel:+902125144115">0212 514 41 15</a></p></article>)}</div></section>}
function Brands(){const[b,set]=useState(null),ref=useRef()
 useEffect(()=>{b&&ref.current.showModal()},[b])
 return <><Head>Markalarımız</Head><div className="grid">{d.brands.map(x=><button className="glass card brand" key={x.n} onClick={()=>set(x)}><Img p={x.img} alt={x.n}/><span>{x.n}{x.v&&' ▶'}</span></button>)}</div>
 {b&&<dialog ref={ref} className="glass" onClose={()=>set(null)}><button className="btn" onClick={()=>ref.current.close()}>Kapat</button><h3>{b.n}</h3>{b.v?<iframe src={`https://www.youtube-nocookie.com/embed/${b.v}?rel=0`} title={b.n} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen/>:<Img p={b.img} alt={b.n}/>}</dialog>}</>}
const Logos=()=><div className="logos glass">{d.logos.map(p=><Img key={p} p={p} alt={p.split('/')[1].replace(/-(logo|marka).*|\.png/g,'')}/>)}</div>
const Faq=({n})=><div className="grid">{d.posts.slice(0,n).map(p=><a className="glass card" key={p.t} href={p.url}><Img p={p.img} className="photo"/><h3>{p.t}</h3><p>Devamını Oku</p></a>)}</div>
function Contact(){const[s,set]=useState('')
 const send=async e=>{e.preventDefault();const f=e.target
  try{const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(f))});if(!r.ok)throw 0;f.reset();set('Mesajınız gönderildi.')}catch{set('Gönderilemedi. Lütfen 0212 514 41 15 numarasını arayın.')}}
 return <section id="iletisim"><h2>İletişim Bilgileri</h2><div className="two"><div className="glass card"><p>{d.address}</p><p><a href="tel:+902125144115">0212 514 41 15</a><br/><a href="tel:+905426833928">0542 683 39 28</a><br/><a href="mailto:info@defneoptik.com.tr">info@defneoptik.com.tr</a></p><p>Pazartesi – Cumartesi: 09:00 – 19.00</p>
 <iframe title="Harita" loading="lazy" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3010.4281611319097!2d28.973162515414305!3d41.01588777929994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x475994fb3dc173c8!2sDefne%20Optik!5e0!3m2!1str!2str!4v1584014725108!5m2!1str!2str"/></div>
 <form className="glass card" onSubmit={send}><h3>İletişim Formu</h3><input type="hidden" name="form-name" value="iletisim"/>{['Ad Soyad','Telefon','E-Posta','Konu'].map(l=><label key={l}>{l}<input name={l} type={l==='E-Posta'?'email':l==='Telefon'?'tel':'text'} required/></label>)}<label>Mesaj<textarea name="Mesaj" rows="4" required/></label><button className="btn">Gönder</button><p role="status">{s}</p></form></div></section>}
const Home=()=><><section className="hero"><Img p={d.slides[0]} loading="eager"/><div className="glass lens"><h1>Defne Optik <b>1974’ten</b> Beri Hizmetinizde</h1><p>{d.intro}</p><Link className="btn" to={d.P.brands}>MARKALAR</Link></div></section>
 <ul className="stats">{[['% 100','Orjinal Ürün'],['100’lerce','Marka'],['1000’lerce','Ürün'],['10.000’lerce','Mutlu Müşteri']].map(([a,b])=><li key={b}><strong>{a}</strong>{b}</li>)}</ul>
 <section><h2>MARKALAR</h2><Link to={d.P.brands}><Img p={d.slides[1]} className="wide" alt="Markalar"/></Link><Logos/></section>
 <section><h2>HİZMETLERİMİZ</h2><Services n={6}/><Link className="btn" to={d.P.services}>Tüm Hizmetlerimiz</Link></section><Team/><section><h2>Sıkça Sorulan Sorular</h2><Faq n={3}/></section><Contact/></>
const About=()=><><Head>HAKKIMIZDA</Head><h2>46 Yıllık Tecrübe</h2><div className="glass card">{d.about.map(t=><p key={t}>{t}</p>)}<Link className="btn" to={d.P.contact}>İletişime Geçin</Link></div><div className="grid">{d.photos.map(p=><Img key={p} p={p} className="photo glass" alt="Defne Optik"/>)}</div><Team/></>
function App(){const[open,set]=useState(false),{pathname}=useLocation()
 useEffect(()=>{set(false);scrollTo(0,0);const t=d.nav.find(n=>encodeURI(n[1])===pathname)?.[0];document.title=t&&pathname!=='/'?t+' | Defne Optik':'Defne Optik'},[pathname])
 return <><header className="glass"><Link to="/"><Img p={d.logo} alt="Defne Optik" loading="eager"/></Link><button className="menu" aria-expanded={open} onClick={()=>set(!open)}>Menü</button><nav className={open?'open':''}>{d.nav.map(([t,u])=><NavLink key={u} to={u}>{t}</NavLink>)}</nav></header>
 <main key={pathname}><Routes><Route path={d.P.about} element={<About/>}/><Route path={d.P.services} element={<><Head>HİZMETLERİMİZ</Head><Services/><Team/></>}/><Route path={d.P.brands} element={<><Brands/><Logos/></>}/><Route path={encodeURI(d.P.faq)} element={<><Head>SIK SORULAN SORULAR</Head><Faq/></>}/><Route path={d.P.contact} element={<Contact/>}/><Route path="*" element={<Home/>}/></Routes></main>
 <footer><p>{d.intro}</p><p>{d.address}</p><p><a href="https://www.instagram.com/defneoptiksirkeci/">Instagram</a> · <a href="https://www.youtube.com/channel/UCQtaq6zVtmlT7GEAC-ghzlA">YouTube</a></p></footer></>}
createRoot(document.getElementById('root')).render(<BrowserRouter><App/></BrowserRouter>)
