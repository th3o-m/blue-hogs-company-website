const { createElement, useState, useEffect, useRef } = React;
const html = htm.bind(createElement);
const pictures = [
  ['hero', 'Portrait of a university student carrying books on campus', 'The campus portrait'],
  ['campus', 'Two students walking outside a university building', 'Between lectures'],
  ['study', 'Student writing in a sunlit library', 'At the study desk']
];

function Icon({ name, size = 20 }) {
  const paths = {
    book: 'M3 4.5c3-.8 6-.4 9 1.5 3-1.9 6-2.3 9-1.5v14c-3-.8-6-.4-9 1.5-3-1.9-6-2.3-9-1.5z M12 6v14',
    left: 'm14.5 5-7 7 7 7', right: 'm9.5 5 7 7-7 7',
    close: 'm5 5 14 14M19 5 5 19', menu: 'M3 7h18M3 12h18M3 17h18',
    mail: 'M3 5h18v14H3z M3 6l9 7 9-7', phone: 'm7 3 3 5-2 3a14 14 0 0 0 5 5l3-2 5 3-1 4C10 22 2 14 3 4z',
    grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'
  };
  return html`<svg width=${size} height=${size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d=${paths[name]} /></svg>`;
}
function Brand() {
  return html`<a href="#home" className="brand" aria-label="Blue Hogs home"><img src="./public/hog-icon.png" alt="" width="40" height="40"/><span>Blue Hogs<span className="brand-period">.</span></span></a>`;
}
function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  useEffect(() => {
    const close = () => setOpen(false);
    const escape = event => {
      if (event.key === 'Escape' && open) { close(); toggle.current?.focus(); }
    };
    const desktop = window.matchMedia('(min-width: 821px)');
    window.addEventListener('hashchange', close);
    document.addEventListener('keydown', escape);
    desktop.addEventListener('change', close);
    return () => {
      window.removeEventListener('hashchange', close);
      document.removeEventListener('keydown', escape);
      desktop.removeEventListener('change', close);
    };
  }, [open]);
  return html`<header><div className="wrap header-inner"><${Brand}/>
    <button className="menu-toggle" ref=${toggle} aria-label=${open ? 'Close menu' : 'Open menu'} aria-expanded=${open} aria-controls="navigation" onClick=${() => setOpen(!open)}><${Icon} name=${open ? 'close' : 'menu'}/></button>
    <nav id="navigation" className=${open ? 'navigation open' : 'navigation'} aria-label="Main navigation" onClick=${() => setOpen(false)}>
      <a href="#company">Our company</a><a href="#student-loans">Student loans</a><a href="#gallery">Deck gallery</a><a className="nav-contact" href="#contact">Get in touch</a>
    </nav></div></header>`;
}
function PhotoFeature() {
  const [current, setCurrent] = useState(0);
  const [file, alt, title] = pictures[current];
  return html`<figure className="hero-photo" aria-label="Campus photo gallery">
    <img key=${file} className=${'photo-' + file} src=${'./public/images/' + file + '.jpg'} alt=${alt} fetchPriority="high"/>
    <figcaption><div className="photo-title" aria-live="polite"><span className="frame-index">${'0' + (current + 1)} / 03</span><span>${title}</span></div>
      <div className="photo-controls"><button aria-label="Previous photograph" onClick=${() => setCurrent((current + 2) % 3)}><${Icon} name="left" size=${16}/></button><button aria-label="Next photograph" onClick=${() => setCurrent((current + 1) % 3)}><${Icon} name="right" size=${16}/></button></div></figcaption>
  </figure>`;
}
function Cover({ deck }) {
  const names = { profile: ['The company','profile.'], loans: ['The student','loan guide.'], planner: ['The semester','planner.'] };
  return html`<div className=${'cover ' + deck.theme} aria-hidden="true">
    ${deck.theme === 'loans' && html`<img src="./public/images/study.jpg" alt="" loading="lazy"/>`}
    <span className="cover-brand"><img src="./public/hog-icon.png" width="24" height="24" alt=""/>Blue Hogs</span>
    <span className="cover-name">${names[deck.id][0]}<br/><i>${names[deck.id][1]}</i></span>
    <span className="cover-art"><b></b><b></b><b></b><b></b><b></b></span>
  </div>`;
}
function currentBook() {
  const match = location.hash.match(/^#book\/(profile|loans|planner)\/(\d+)$/);
  if (!match) return null;
  const deck = decks.find(item => item.id === match[1]);
  const page = Math.max(0, Math.min(deck.pages.length - 1, Number(match[2]) - 1));
  return { deck, page };
}
function Reader({ book, turn, close }) {
  const dialog = useRef(null);
  const { deck, page } = book;
  const content = deck.pages[page];
  useEffect(() => {
    const node = dialog.current;
    node.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { node.close(); document.body.style.overflow = overflow; };
  }, []);
  return html`<dialog className="reader" ref=${dialog} aria-labelledby="book-title" onCancel=${e => { e.preventDefault(); close(); }} onKeyDown=${e => {
    if (e.key === 'ArrowLeft' && page > 0) {e.preventDefault(); turn(page - 1);}
    if (e.key === 'ArrowRight' && page < deck.pages.length - 1) {e.preventDefault(); turn(page + 1);}
  }}><div className="reader-shell"><div className="reader-top"><span><${Icon} name="book"/> ${deck.title}</span><button className="icon-button" aria-label="Close book" onClick=${close} autoFocus><${Icon} name="close"/></button></div>
    <div className="spread"><img src=${'./public/images/' + content.image + '.jpg'} alt=${content.alt}/><article aria-live="polite" aria-atomic="true"><span className="label">${deck.category} / ${String(page + 1).padStart(2,'0')}</span><h2 id="book-title">${content.title}</h2><p>${content.body}</p>${content.contact && html`<a className="primary" href=${'mailto:' + contact.email + '?subject=Student%20loan%20enquiry'}><${Icon} name="mail"/>Email Blue Hogs</a>`}</article></div>
    <div className="reader-bottom"><button disabled=${page === 0} onClick=${() => turn(page - 1)}><${Icon} name="left" size=${16}/>Previous</button><span>Page ${page + 1} of ${deck.pages.length}</span><button disabled=${page === deck.pages.length - 1} onClick=${() => turn(page + 1)}>Next<${Icon} name="right" size=${16}/></button></div>
  </div></dialog>`;
}
function App() {
  const [book, setBook] = useState(currentBook);
  const bookTrigger = useRef(null);
  useEffect(() => {
    const update = () => setBook(currentBook());
    window.addEventListener('hashchange', update);
    if (!currentBook() && location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
    return () => window.removeEventListener('hashchange', update);
  }, []);
  function openBook(id, event) {
    bookTrigger.current = event.currentTarget;
    location.hash = 'book/' + id + '/1';
  }
  function turn(page) {
    history.replaceState(history.state, '', '#book/' + book.deck.id + '/' + (page + 1));
    setBook(currentBook());
  }
  function close() {
    if (bookTrigger.current) history.back();
    else {
      history.replaceState(null, '', '#gallery');
      setBook(null);
      document.getElementById('gallery')?.scrollIntoView();
      document.querySelector('.deck')?.focus({ preventScroll: true });
    }
  }
  useEffect(() => {
    if (!book && bookTrigger.current) {
      bookTrigger.current.focus({ preventScroll: true });
      bookTrigger.current = null;
    }
  }, [book]);
  return html`<a href="#main" className="skip">Skip to content</a><div id="home"></div><${Header}/>
  <main id="main">
    <section className="wrap hero" aria-labelledby="hero-heading"><div className="hero-copy">
      <div className="eyebrow"><span className="rule"></span>Student finance in Botswana</div>
      <h1 id="hero-heading">Big ambitions.<br/><em>Campus lives.</em></h1>
      <p>Student loans for university life, from a Botswana company owned entirely by young people.</p>
      <div className="hero-actions"><a className="primary" href="#student-loans">Explore student loans</a><button className="secondary" onClick=${e => openBook('profile', e)}><${Icon} name="book" size=${18}/>Company profile</button></div>
    </div><${PhotoFeature}/></section>
    <section className="facts" aria-label="Blue Hogs at a glance"><div className="wrap facts-row"><div><strong>100<span>%</span></strong><span>Youth owned</span></div><div><strong>Botswana</strong><span>Our home</span></div><div><strong>Student loans</strong><span>Our focus</span></div></div></section>
    <section id="company" className="wrap company section"><div className="section-label"><span className="rule"></span>Our company</div><div><h2>Built by youth.<br/><em>Starting with students.</em></h2><p>Blue Hogs is an aspiring financial advisory company. Our work begins with university students and the expenses that shape a semester, from books and transport to the next payment deadline.</p><button className="text-button" onClick=${e => openBook('profile', e)}><${Icon} name="book" size=${18}/>Read our company book</button></div></section>
    <section id="student-loans" className="loan-section"><div className="wrap loan-grid"><div className="loan-image"><img src="./public/images/study.jpg" alt="A student working with handwritten notes in a library" loading="lazy"/></div><div className="loan-copy"><div className="section-label"><span className="rule"></span>Student loans</div><h2>Before you<br/><em>borrow.</em></h2><p>A loan starts with a question. Use our guide to work out what you need and prepare for a conversation about costs and repayment.</p>
      <div className="questions"><details><summary>Who can enquire?</summary><p>Our current focus is university students. Contact Blue Hogs to ask about eligibility and current availability.</p></details><details><summary>What should I ask about?</summary><p>Ask for the loan amount, interest, fees, total repayment and due dates in writing before deciding.</p></details><details><summary>How do I get started?</summary><p>Email or call us with a short description of the expense and when it is due. <a href="#contact">Find our contact details</a>.</p></details></div>
      <button className="primary" onClick=${e => openBook('loans', e)}>Open the student guide</button></div></div></section>
    <section className="wrap section gallery" id="gallery"><div className="section-label"><span className="rule"></span>Resource library</div><h2>The deck <em>gallery.</em></h2><div className="deck-grid">${decks.map(deck => html`<button key=${deck.id} className="deck" aria-label=${'Read ' + deck.title.toLowerCase()} onClick=${e => openBook(deck.id, e)}><${Cover} deck=${deck}/><span className="deck-meta"><span>${deck.category}</span><span>${deck.pages.length} pages</span></span><span className="deck-title">${deck.title} <${Icon} name="book" size=${20}/></span></button>`)}</div></section>
    <section className="contact" id="contact"><div className="wrap contact-grid"><div><div className="section-label"><span className="rule"></span>Get in touch</div><h2>Talk to <em>Blue Hogs.</em></h2><p>Have a student loan question or a company enquiry? Reach us directly.</p></div><div className="channels"><a href=${'mailto:' + contact.email}><${Icon} name="mail"/><span><small>Email</small>${contact.email}</span></a><a href=${'tel:' + contact.phone}><${Icon} name="phone"/><span><small>Phone</small>${contact.displayPhone}</span></a></div></div></section>
  </main><footer className="wrap"><${Brand}/><span>© ${new Date().getFullYear()} Blue Hogs</span><a href="#home">Back to top</a></footer>
  ${book && html`<${Reader} book=${book} turn=${turn} close=${close}/>`}`;
}
ReactDOM.createRoot(document.getElementById('root')).render(html`<${App}/>`);
