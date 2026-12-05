import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Search, Bookmark, BookmarkCheck, BookOpen, Sparkles, SlidersHorizontal,
  X, WandSparkles, MoonStar, Feather, Library, ChevronDown, Stars
} from 'lucide-react';
import './style.css';

const books = [
  {id:1,title:'The Beginner’s Guide to Defensive Magic',author:'A. Widdershins',subject:'Defence Against Dark Arts',status:'Available',tone:'wine',desc:'A practical introduction to protective charms, shields and magical safety.'},
  {id:2,title:'The Art and Practice of Charms',author:'Mirabel Thistledown',subject:'Charms',status:'Borrowed',tone:'blue',desc:'Explore the enchantments that make everyday wizarding life easier.'},
  {id:3,title:'A Field Guide to Magical Plants',author:'B. Bramblewick',subject:'Herbology',status:'Available',tone:'green',desc:'Identify unusual plants and understand their magical properties.'},
  {id:4,title:'Potions: Principles and Preparations',author:'Cassian Peverell',subject:'Potions',status:'Available',tone:'gold',desc:'A careful study of ingredients, process, timing and potion safety.'},
  {id:5,title:'The History of Wizarding Britain',author:'E. Ravenscroft',subject:'History of Magic',status:'Available',tone:'slate',desc:'A journey through important events, places and magical traditions.'},
  {id:6,title:'Astronomy for Curious Witches and Wizards',author:'Lunaire Starling',subject:'Astronomy',status:'Borrowed',tone:'violet',desc:'Read the night sky and discover how celestial movements are studied.'},
  {id:7,title:'Advanced Transfiguration: Form and Focus',author:'Octavia McGonagall',subject:'Transfiguration',status:'Available',tone:'wine',desc:'A guide to transformation theory and disciplined practice.'},
  {id:8,title:'Magical Creatures and Their Habitats',author:'Newt Scamander',subject:'Care of Magical Creatures',status:'Available',tone:'green',desc:'An illustrated field guide to extraordinary creatures and their needs.'}
];

function App() {
  const [q,Q] = useState('');
  const [subject,S] = useState('All subjects');
  const [status,T] = useState('All');
  const [saved,V] = useState([1,3]);
  const [tab,B] = useState('discover');
  const [detail,D] = useState(null);
  const [house,H] = useState('');
  const [dobbyOpen,DO] = useState(false);
  const subjects = ['All subjects', ...new Set(books.map(b=>b.subject))];
  const list = useMemo(() => books.filter(b =>
    (tab !== 'saved' || saved.includes(b.id)) &&
    (subject === 'All subjects' || b.subject === subject) &&
    (status === 'All' || b.status === status) &&
    [b.title,b.author,b.subject,b.desc].join(' ').toLowerCase().includes(q.toLowerCase())
  ), [q,subject,status,saved,tab]);
  const toggle = id => V(a => a.includes(id) ? a.filter(x=>x!==id) : [...a,id]);

  return <div className="app">
    <div className="sky-dust" aria-hidden="true"/>
    <header>
      <a className="brand" href="#top" aria-label="Hogwarts Library home">
        <span className="crest"><span>✦</span></span>
        <span><b>THE HOGWARTS LIBRARY</b><small>LIBRARY OF MAGICAL STUDIES</small></span>
      </a>
      <nav>
        <button className={tab==='discover'?'active':''} onClick={()=>B('discover')}>Discover</button>
        <button className={tab==='saved'?'active':''} onClick={()=>B('saved')}>My reading list <i>{saved.length}</i></button>
      </nav>
      <span className="access"><Stars size={13}/> STUDENT ACCESS</span>
    </header>

    <main id="top">
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={13}/> THE CASTLE IS QUIET. THE BOOKS ARE AWAKE.</div>
          <h1>Some secrets<br/>are <em>better read</em><br/>after dark.</h1>
          <p>Wander through the shelves, uncover forgotten knowledge, and find the next chapter of your magical education.</p>
          <div className="hero-actions">
            <button className="primary-action" onClick={()=>document.getElementById('catalogue')?.scrollIntoView({behavior:'smooth'})}>Explore the library <BookOpen size={16}/></button>
            <span><MoonStar size={15}/> Open late. Always.</span>
          </div>
          <div className="hero-footnote"><span>✧</span> A LITTLE MAGIC, A LOT OF KNOWLEDGE <span>✧</span></div>
        </div>

        <div className="hero-art" aria-label="Illustrated magical castle scene">
          <div className="art-halo"/>
          <div className="moon-orb"/>
          <div className="castle-back">
            <i className="tower t1"/><i className="tower t2"/><i className="tower t3"/>
            <i className="castle-body"/><i className="castle-roof"/>
            <span className="castle-window w1"/><span className="castle-window w2"/><span className="castle-window w3"/>
          </div>
          <div className="hill"/>
          <div className="snitch"><span className="snitch-ball">✦</span><i className="wing left-wing"/><i className="wing right-wing"/></div>
          <div className="floating-candle c1"/><div className="floating-candle c2"/><div className="floating-candle c3"/>
          <div className="owl-silhouette">⌁</div>
          <div className="cloaked-shadow"><i className="cloak-head"/><i className="cloak-body"/><i className="cloak-fold"/></div>
          <div className="art-caption"><span>THE WISDOM OF THE AGES</span><b>THE RESTRICTED SECTION</b></div>
          <div className="spell-trail trail-one"/><div className="spell-trail trail-two"/>
        </div>
      </section>

      <section className="magic-strip">
        <div><WandSparkles/><span><b>CHARMS & SPELLS</b><small>Discover the extraordinary</small></span></div>
        <div><MoonStar/><span><b>AFTER-HOURS STUDY</b><small>Knowledge never sleeps</small></span></div>
        <div><Feather/><span><b>ANCIENT WISDOM</b><small>Stories in every spine</small></span></div>
      </section>

      <section className="house-hall" aria-labelledby="house-title">
        <div className="house-heading">
          <label>THE SORTING HALL</label>
          <h2 id="house-title">Where do you belong?</h2>
          <p>Every curious mind has a place at Hogwarts. Choose a house to leave your mark on the library.</p>
        </div>
        <div className="house-grid">
          <button className={`house-card gryffindor ${house==='Gryffindor'?'chosen':''}`} onClick={()=>H('Gryffindor')}>
            <span className="house-animal">♌</span><b>GRYFFINDOR</b><small>Courage · Bravery · Determination</small><i>Scarlet & gold</i>
          </button>
          <button className={`house-card slytherin ${house==='Slytherin'?'chosen':''}`} onClick={()=>H('Slytherin')}>
            <span className="house-animal">♜</span><b>SLYTHERIN</b><small>Ambition · Cunning · Resourcefulness</small><i>Emerald & silver</i>
          </button>
          <button className={`house-card ravenclaw ${house==='Ravenclaw'?'chosen':''}`} onClick={()=>H('Ravenclaw')}>
            <span className="house-animal">✧</span><b>RAVENCLAW</b><small>Wisdom · Wit · Curiosity</small><i>Blue & bronze</i>
          </button>
          <button className={`house-card hufflepuff ${house==='Hufflepuff'?'chosen':''}`} onClick={()=>H('Hufflepuff')}>
            <span className="house-animal">☼</span><b>HUFFLEPUFF</b><small>Patience · Loyalty · Fairness</small><i>Yellow & black</i>
          </button>
        </div>
        <div className="house-result" aria-live="polite">
          {house ? <><span>✦</span> The library welcomes a {house} student. Your place among the shelves is waiting.</> : <><span>✦</span> The Sorting Hat is waiting. Choose a house to reveal your welcome.</>}
        </div>
      </section>

      <section className="dobby-corner">
        <div className="sock-art" aria-hidden="true"><span>✧</span><i/></div>
        <div className="dobby-copy">
          <label>A SMALL SURPRISE FROM THE CASTLE</label>
          <h3>A sock? For Dobby?</h3>
          <p>Some of the smallest gifts carry the greatest magic.</p>
          <button onClick={()=>DO(v=>!v)}>{dobbyOpen ? 'Hide Dobby’s message' : 'Leave a sock for Dobby'}</button>
          {dobbyOpen && <div className="dobby-message" role="status">“Dobby is free!” <span>Thank you for your kindness, curious reader.</span></div>}
        </div>
        <span className="dobby-star">✦</span>
      </section>

      <section className="catalog" id="catalogue">
        <div className="heading">
          <div><label>THE CATALOGUE</label><h2>{tab==='saved'?'Your reading list':'What shall we discover?'}</h2></div>
          <span>✧ Knowledge is its own kind of magic</span>
        </div>
        <div className="filters">
          <div className="search"><Search size={18}/><input value={q} onChange={e=>Q(e.target.value)} placeholder="Search books, subjects, authors..."/></div>
          <div className="select"><SlidersHorizontal size={16}/><select value={subject} onChange={e=>S(e.target.value)}>{subjects.map(x=><option key={x}>{x}</option>)}</select><ChevronDown size={14}/></div>
          <div className="select"><select value={status} onChange={e=>T(e.target.value)}><option>All</option><option>Available</option><option>Borrowed</option></select><ChevronDown size={14}/></div>
        </div>
        <div className="countline"><span>{list.length} books in this view</span><span>ILLUMINATED CATALOGUE · EST. 993 AD</span></div>
        {list.length ? <div className="grid">{list.map(b=><article className="card" key={b.id}>
          <button className="save" onClick={()=>toggle(b.id)} aria-label="Toggle saved">{saved.includes(b.id)?<BookmarkCheck/>:<Bookmark/>}</button>
          <button className="book" onClick={()=>D(b)}>
            <div className={'cover '+b.tone}><span>✦</span><strong>{b.title.split(' ').slice(0,4).join(' ')}</strong><span>✧</span><small>H · L</small></div>
            <label>{b.subject}</label><h3>{b.title}</h3><p>{b.author}</p>
            <small className={b.status==='Available'?'available':'borrowed'}>● {b.status}</small>
          </button>
          <button className="details" onClick={()=>D(b)}>View book details ↗</button>
        </article>)}</div> : <div className="empty"><BookOpen/><h3>No books found</h3><p>Try another search or change your filters.</p><button onClick={()=>{Q('');S('All subjects');T('All')}}>Clear filters</button></div>}
      </section>

      <section className="librarian-note">
        <div className="note-icon"><Feather/></div>
        <div><b>A NOTE FROM THE LIBRARIAN</b><p>Some knowledge is waiting to be discovered. Save a title to keep it close for your next visit.</p></div>
        <span className="note-star">✧</span>
      </section>
    </main>

    <footer><span>THE HOGWARTS LIBRARY · A FAN-INSPIRED PRODUCT CONCEPT</span><span>MADE FOR CURIOUS MINDS ✧</span></footer>

    {detail && <div className="overlay" onClick={()=>D(null)}><div className="dialog" onClick={e=>e.stopPropagation()}>
      <button className="close" onClick={()=>D(null)}><X/></button>
      <div className={'cover large '+detail.tone}><span>✦</span><strong>{detail.title}</strong><span>✧</span><small>H · L</small></div>
      <div><label>{detail.subject}</label><h2>{detail.title}</h2><p>By {detail.author}</p><p>{detail.desc}</p><small className={detail.status==='Available'?'available':'borrowed'}>● {detail.status}</small><br/><button className="gold" onClick={()=>toggle(detail.id)}>{saved.includes(detail.id)?'Remove from reading list':'Save to reading list'}</button></div>
    </div></div>}
  </div>;
}
createRoot(document.getElementById('root')).render(<App/>);
