// app.jsx — Деулино Resort, основное приложение
const { useState, useEffect, useRef } = React;

/* ----------------------------- ТЕМА ----------------------------- */
const PALETTES = {
  dark: { bg: "#0e0e0d", bg2: "#131312", surface: "#1a1916", surface2: "#211f1a", text: "#f2ece0", muted: "#9b958a", gold: "#c8a24a", goldB: "#e6cd86", line: "rgba(200,162,74,.22)", heroTint: "rgba(10,9,7,.46)" },
  light: { bg: "#f1ebdf", bg2: "#e8e0d0", surface: "#ffffff", surface2: "#f6f1e7", text: "#211d16", muted: "#6c665b", gold: "#9a7726", goldB: "#b8922f", line: "rgba(60,50,30,.16)", heroTint: "rgba(20,16,10,.34)" }
};
const FONTS = {
  classic: { disp: "'Cormorant', Georgia, serif", body: "'Golos Text', system-ui, sans-serif", dispW: 600, hKern: "-.01em" },
  modern: { disp: "'Oswald', system-ui, sans-serif", body: "'Golos Text', system-ui, sans-serif", dispW: 700, hKern: ".005em" },
  editorial: { disp: "'Oswald', system-ui, sans-serif", body: "'Golos Text', system-ui, sans-serif", dispW: 700, hKern: ".005em" }
};
function applyTheme(pal, font) {
  const p = PALETTES[pal] || PALETTES.dark,f = FONTS[font] || FONTS.classic;
  const r = document.documentElement.style;
  Object.entries({ "--bg": p.bg, "--bg2": p.bg2, "--surface": p.surface, "--surface2": p.surface2, "--text": p.text, "--muted": p.muted, "--gold": p.gold, "--goldB": p.goldB, "--line": p.line, "--heroTint": p.heroTint, "--fd": f.disp, "--fb": f.body, "--fdw": f.dispW, "--hkern": f.hKern }).
  forEach(([k, v]) => r.setProperty(k, v));
}

const tt = (v, tone) => v && typeof v === "object" && "irony" in v ? tone === "serious" ? v.serious : v.irony : v;

/* --------------------------- ПРИМИТИВЫ --------------------------- */
function Kicker({ children }) {return <div className="kicker">{children}</div>;}
function Btn({ href, onClick, kind = "solid", children, ...p }) {
  return <a href={href} onClick={onClick} className={"btn btn-" + kind} {...p}>{children}</a>;
}
function Reveal({ children, className = "", as: Tag = "div", style }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;if (!el) return;
    const io = new IntersectionObserver((e) => {e.forEach((x) => {if (x.isIntersecting) {x.target.classList.add("in");io.unobserve(x.target);}});}, { threshold: .14 });
    io.observe(el);return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={"reveal " + className} style={style}>{children}</Tag>;
}

/* ---------------------------- ШАПКА ----------------------------- */
function Header({ tone }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => {const f = () => setSolid(window.scrollY > 40);f();window.addEventListener("scroll", f);return () => window.removeEventListener("scroll", f);}, []);
  const links = [["#houses", "Домики"], ["#amenities", "Баня и досуг"], ["#events", "Свадьбы"], ["#gallery", "Галерея"], ["#booking", "Контакты"]];
  return (
    <header className={"hdr" + (solid ? " solid" : "")}>
      <div className="wrap hdr-in">
        <a href="#top" className="logo" aria-label="Деулино Resort">
          <span className="logo-mark">Д</span>
          <span className="logo-tx"><b>ДЕУЛИНО</b><i>ЭКО-ОТЕЛЬ · МЕЩЁРСКИЙ ПАРК</i></span>
        </a>
        <nav className="nav">{links.map(([h, t]) => <a key={h} href={h}>{t}</a>)}</nav>
        <div className="hdr-cta">
          <a href={PHONE_HREF} className="hdr-phone">{PHONE}</a>
          <Btn href="#booking" kind="solid">Забронировать</Btn>
        </div>
        <button className="burger" onClick={() => setOpen((o) => !o)} aria-label="Меню">{open ? "✕" : "☰"}</button>
      </div>
      {open && <div className="mnav">{links.map(([h, t]) => <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>)}
        <a href={PHONE_HREF} className="mnav-ph">{PHONE}</a></div>}
    </header>);

}

/* ----------------------------- HERO ----------------------------- */
function Hero({ tone }) {
  const title = tt(HERO.title, tone);
  return (
    <section className="hero" id="top">
      <div className="hero-img" style={{ backgroundImage: `url(${HERO.cover})` }} />
      <div className="hero-tint" />
      <div className="wrap hero-in">
        <div className="hero-copy">
          <Kicker>{HERO.kicker}</Kicker>
          <h1 className="hero-h1">{title[0]}<br /><span className="gold-it">{title[1]}</span></h1>
          <p className="hero-sub">{tt(HERO.sub, tone)}</p>
          <div className="hero-btns">
            <Btn href="#booking" kind="solid">Забронировать домик</Btn>
            <Btn href={PHONE_HREF} kind="ghost">Позвонить · {PHONE}</Btn>
          </div>
        </div>
      </div>
      <div className="hero-stats wrap">
        {STATS.map((s, i) => <div className="hstat" key={i}><b>{s.n}</b><span>{s.l}</span></div>)}
      </div>
    </section>);

}

/* ------------------------------ УТП ----------------------------- */
function Usp({ tone }) {
  return (
    <section className="section" id="about">
      <div className="wrap">
        <Reveal><Kicker>Почему Деулино</Kicker>
        <h2 className="h2">Дорого. Богато.<br /><span className="gold-it">По-деревенски.</span></h2></Reveal>
        <div className="usp-grid">
          {USP.map((u, i) =>
          <Reveal className="usp-card" key={i} style={{ transitionDelay: i * 70 + "ms" }}>
              <div className="usp-img" style={{ backgroundImage: `url(${u.img})` }} />
              <div className="usp-body">
                <h3 className="usp-t">{u.t}</h3>
                <p className="usp-d">{tt(u.d, tone)}</p>
              </div>
              <span className="usp-num">0{i + 1}</span>
            </Reveal>
          )}
        </div>
      </div>
    </section>);

}

/* --------------------------- КАТАЛОГ ---------------------------- */
function HouseRow({ h, i, tone, onBook }) {
  const flip = i % 2 === 1;
  return (
    <Reveal className={"hrow" + (flip ? " flip" : "")}>
      {h.placeholder ?
      <div className="hrow-cover ph">
          <span className="ph-mark">Д</span>
          <span className="hrow-tag">{h.tag}</span>
          <span className="ph-note">Фото скоро</span>
        </div> :
      <div className="hrow-cover" style={{ backgroundImage: `url(${h.cover})` }}>
          <span className="hrow-tag">{h.tag}</span>
        </div>}
      <div className="hrow-body">
        <div className="hrow-head">
          <h3 className="hrow-name">{h.name}</h3>
          <div className="hrow-price"><span>от</span> {h.price} ₽<i>/сутки</i></div>
        </div>
        <p className="hrow-desc">{h.desc}</p>
        <div className="chips">{h.specs.map((s, k) => <span className="chip" key={k}>{s}</span>)}</div>
        {!h.placeholder && h.gallery &&
        <div className="hrow-thumbs">{h.gallery.slice(0, 4).map((g, k) => <span key={k} className="thumb" style={{ backgroundImage: `url(${g})` }} />)}</div>}
        <div className="hrow-act">
          <Btn href="#booking" kind="solid" onClick={() => onBook(h.id)}>Забронировать</Btn>
          <a href={PHONE_HREF} className="lnk">или позвонить →</a>
        </div>
      </div>
    </Reveal>);

}
function HouseCard({ h, tone, onBook }) {
  return (
    <Reveal className="hcard">
      {h.placeholder ?
      <div className="hcard-cover ph">
          <span className="ph-mark">Д</span>
          <span className="hrow-tag">{h.tag}</span>
          <span className="ph-note">Фото скоро</span>
          <div className="hcard-price"><span>от</span> {h.price} ₽<i>/сутки</i></div>
        </div> :
      <div className="hcard-cover" style={{ backgroundImage: `url(${h.cover})` }}>
          <span className="hrow-tag">{h.tag}</span>
          <div className="hcard-price"><span>от</span> {h.price} ₽<i>/сутки</i></div>
        </div>}
      <div className="hcard-body">
        <h3 className="hrow-name">{h.name}</h3>
        <p className="hcard-desc">{h.desc}</p>
        <div className="chips">{h.specs.map((s, k) => <span className="chip" key={k}>{s}</span>)}</div>
        <Btn href="#booking" kind="solid" onClick={() => onBook(h.id)}>Забронировать</Btn>
      </div>
    </Reveal>);

}
function Houses({ tone, layout, onBook }) {
  return (
    <section className="section alt" id="houses">
      <div className="wrap">
        <Reveal className="sec-head">
          <div><Kicker>Каталог · {HOUSES.length} домов</Kicker><h2 className="h2">Где жить</h2></div>
          <p className="sec-lead">От домика на двоих до «Бельведера» на двадцать гостей. Цены — за сутки; часть домов скоро дополним фото.</p>
        </Reveal>
        {layout === "cards" ?
        <div className="hcards">{HOUSES.map((h) => <HouseCard key={h.id} h={h} tone={tone} onBook={onBook} />)}</div> :
        <div className="hrows">{HOUSES.map((h, i) => <HouseRow key={h.id} h={h} i={i} tone={tone} onBook={onBook} />)}</div>}
      </div>
    </section>);

}

/* ------------------------ ИНФРАСТРУКТУРА ------------------------ */
function Amenities({ tone }) {
  return (
    <section className="section" id="amenities">
      <div className="wrap">
        <Reveal><Kicker>Баня и досуг</Kicker><h2 className="h2">Чем заняться</h2></Reveal>
        <div className="am-grid">
          {AMENITIES.map((a, i) =>
          <Reveal className="am-card" key={i} style={{ transitionDelay: i % 3 * 60 + "ms" }}>
              <div className="am-img" style={{ backgroundImage: `url(${a.img})` }} />
              <div className="am-body"><h3 className="am-t">{a.t}</h3><p className="am-d">{tt(a.d, tone)}</p></div>
            </Reveal>
          )}
        </div>
      </div>
    </section>);

}

/* ---------------------------- СВАДЬБЫ --------------------------- */
function Events({ tone }) {
  return (
    <section className="section alt" id="events">
      <div className="wrap ev-in">
        <Reveal className="ev-text">
          <Kicker>Торжества</Kicker>
          <h2 className="h2">{EVENTS.title[0]}<br /><span className="gold-it">{EVENTS.title[1]}</span></h2>
          <p className="ev-sub">{tt(EVENTS.sub, tone)}</p>
          <ul className="ev-list">
            <li>Банкетный зал и беседки</li>
            <li>Выездные фотозоны и живая музыка</li>
            <li>Кейтеринг, шашлык, бани на дровах</li>
            <li>Размещение гостей в домиках</li>
          </ul>
          <Btn href="#booking" kind="solid">Обсудить праздник</Btn>
        </Reveal>
        <Reveal className="ev-collage">
          {EVENTS.imgs.map((im, i) => <span key={i} className={"ev-im ev-im" + i} style={{ backgroundImage: `url(${im})` }} />)}
        </Reveal>
      </div>
    </section>);

}

/* ---------------------------- ГАЛЕРЕЯ --------------------------- */
function Gallery({ onOpen }) {
  return (
    <section className="section" id="gallery">
      <div className="wrap">
        <Reveal className="sec-head">
          <div><Kicker>Галерея</Kicker><h2 className="h2">Как это выглядит</h2></div>
          <p className="sec-lead">Фотографии иллюстративные — передают атмосферу, интерьеры и экстерьеры базы.</p>
        </Reveal>
        <div className="gal">
          {GALLERY.map((g, i) =>
          <button className="gal-i" key={i} style={{ backgroundImage: `url(${g})` }} onClick={() => onOpen(i)} aria-label={"Фото " + (i + 1)} />
          )}
        </div>
      </div>
    </section>);

}
function Lightbox({ idx, onClose, onNav }) {
  useEffect(() => {
    const k = (e) => {if (e.key === "Escape") onClose();if (e.key === "ArrowRight") onNav(1);if (e.key === "ArrowLeft") onNav(-1);};
    window.addEventListener("keydown", k);return () => window.removeEventListener("keydown", k);
  }, [onClose, onNav]);
  if (idx == null) return null;
  return (
    <div className="lb" onClick={onClose}>
      <button className="lb-x" onClick={onClose} aria-label="Закрыть">✕</button>
      <button className="lb-nav lb-prev" onClick={(e) => {e.stopPropagation();onNav(-1);}} aria-label="Назад">‹</button>
      <img className="lb-img" src={GALLERY[idx]} alt="" onClick={(e) => e.stopPropagation()} />
      <button className="lb-nav lb-next" onClick={(e) => {e.stopPropagation();onNav(1);}} aria-label="Вперёд">›</button>
      <div className="lb-count">{idx + 1} / {GALLERY.length}</div>
    </div>);

}

/* ------------------------- ХОРОШО ЗНАТЬ -------------------------- */
function Info() {
  return (
    <section className="section infobar" id="info">
      <div className="wrap">
        <Reveal className="sec-head">
          <div><Kicker>Хорошо знать</Kicker><h2 className="h2">Перед поездкой</h2></div>
          <p className="sec-lead">Эко-отель в национальном парке «Мещёрский», на берегу реки Пра.</p>
        </Reveal>
        <div className="info-grid">
          {INFO.map((x, i) =>
          <Reveal className="info-cell" key={i} style={{ transitionDelay: i % 4 * 50 + "ms" }}>
              <b>{x.k}</b><span>{x.v}</span>
            </Reveal>
          )}
        </div>
      </div>
    </section>);

}

/* ------------------------- ФОРМА БРОНИ -------------------------- */
function Booking({ tone, preset }) {
  const [f, setF] = useState({ name: "", phone: "", house: "", date: "", guests: "", msg: "" });
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState("");
  useEffect(() => {if (preset) setF((s) => ({ ...s, house: preset }));}, [preset]);
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    if (!f.name.trim() || f.phone.replace(/\D/g, "").length < 10) {setErr("Укажите имя и телефон — перезвоним за 15 минут.");return;}
    setErr("");setSent(true);
  };
  return (
    <section className="section booking" id="booking">
      <div className="wrap book-in">
        <Reveal className="book-info">
          <Kicker>Бронирование</Kicker>
          <h2 className="h2">Забронировать<br /><span className="gold-it">отдых</span></h2>
          <p className="book-lead">Оставьте заявку — подберём дом под даты и количество гостей, протопим баню к приезду. Или позвоните напрямую.</p>
          <div className="book-contacts">
            <a className="bc" href={PHONE_HREF}><span className="bc-l">Телефон</span><b>{PHONE}</b></a>
            <a className="bc" href={WA_HREF} target="_blank" rel="noreferrer"><span className="bc-l">WhatsApp</span><b>Написать в WhatsApp</b></a>
            <div className="bc"><span className="bc-l">Адрес</span><b>д. Деулино · нац. парк «Мещёрский», Рязанская обл.</b></div>
            <div className="bc"><span className="bc-l">Заезд / выезд</span><b>14:00 / 12:00 · с питомцами бесплатно</b></div>
          </div>
        </Reveal>
        <Reveal className="book-card">
          {!sent ?
          <form onSubmit={submit} noValidate>
              <label className="fl">Имя<input value={f.name} onChange={set("name")} placeholder="Как к вам обращаться" /></label>
              <label className="fl">Телефон<input value={f.phone} onChange={set("phone")} placeholder="+7 ___ ___-__-__" inputMode="tel" /></label>
              <div className="fl2">
                <label className="fl">Домик
                  <select value={f.house} onChange={set("house")}>
                    <option value="">На выбор управляющего</option>
                    {HOUSES.map((h) => <option key={h.id} value={h.id}>{h.name}</option>)}
                    <option value="banquet">Банкет / свадьба</option>
                  </select>
                </label>
                <label className="fl">Дата заезда<input type="date" value={f.date} onChange={set("date")} /></label>
              </div>
              <label className="fl">Гостей<input value={f.guests} onChange={set("guests")} placeholder="например, 6" inputMode="numeric" /></label>
              <label className="fl">Комментарий<textarea value={f.msg} onChange={set("msg")} rows="2" placeholder="Баня, мангал, пляж, питомец — что нужно?" /></label>
              {err && <div className="ferr">{err}</div>}
              <button className="btn btn-solid btn-full" type="submit">Отправить заявку</button>
              <p className="fnote">Нажимая кнопку, вы соглашаетесь, что мы перезвоним.</p>
            </form> :

          <div className="book-ok">
              <div className="ok-mark">✓</div>
              <h3>Заявка принята</h3>
              <p>Спасибо, {f.name.split(" ")[0] || "друг"}! Перезвоним в течение 15 минут на {f.phone}. Если горит — звоните сами: <a href={PHONE_HREF}>{PHONE}</a>.</p>
              <button className="lnk" onClick={() => {setSent(false);setF({ name: "", phone: "", house: "", date: "", guests: "", msg: "" });}}>← Новая заявка</button>
            </div>
          }
        </Reveal>
      </div>
    </section>);

}

/* ----------------------------- FOOTER --------------------------- */
function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap ftr-in">
        <div className="ftr-brand"><span className="logo-mark">Д</span><b>ДЕУЛИНО RESORT</b></div>
        <nav className="ftr-nav"><a href="#houses">Домики</a><a href="#amenities">Баня и досуг</a><a href="#events">Свадьбы</a><a href="#gallery">Галерея</a><a href="#booking">Контакты</a></nav>
        <a href={PHONE_HREF} className="ftr-ph">{PHONE}</a>
      </div>
      <div className="wrap ftr-fine">Эко-отель «Деулино» · домики в аренду · банкетный зал · баня на дровах · нац. парк «Мещёрский», Рязанская обл. · {new Date().getFullYear()}</div>
    </footer>);

}

/* ------------------------------ APP ----------------------------- */
function App() {
  const [lb, setLb] = useState(null);
  const [preset, setPreset] = useState("");
  useEffect(() => { applyTheme("dark", "modern"); }, []);
  const onBook = (id) => setPreset(id);
  return (
    <div>
      <Header tone="serious" />
      <Hero tone="serious" />
      <Usp tone="serious" />
      <Houses tone="serious" layout="rows" onBook={onBook} />
      <Amenities tone="serious" />
      <Events tone="serious" />
      <Gallery onOpen={(i) => setLb(i)} />
      <Info />
      <Booking tone="serious" preset={preset} />
      <Footer />
      <Lightbox idx={lb} onClose={() => setLb(null)} onNav={(d) => setLb((i) => (i + d + GALLERY.length) % GALLERY.length)} />
    </div>);

}
ReactDOM.createRoot(document.getElementById("root")).render(<App />);