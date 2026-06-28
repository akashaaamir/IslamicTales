import { useState } from "react";

const stories = [
  { id: "adam", name: "Hazrat Adam (AS)", category: "Prophets", icon: "🌿" },
  { id: "nuh", name: "Hazrat Nuh (AS)", category: "Prophets", icon: "⛵" },
  { id: "ibrahim", name: "Hazrat Ibrahim (AS)", category: "Prophets", icon: "🔥" },
  { id: "ismail", name: "Hazrat Ismail (AS)", category: "Prophets", icon: "🕌" },
  { id: "yusuf", name: "Hazrat Yusuf (AS)", category: "Prophets", icon: "⭐" },
  { id: "musa", name: "Hazrat Musa (AS)", category: "Prophets", icon: "🌊" },
  { id: "dawood", name: "Hazrat Dawood (AS)", category: "Prophets", icon: "🎵" },
  { id: "sulaiman", name: "Hazrat Sulaiman (AS)", category: "Prophets", icon: "👑" },
  { id: "isa", name: "Hazrat Isa (AS)", category: "Prophets", icon: "✨" },
  { id: "muhammad", name: "Prophet Muhammad (SAW)", category: "Prophets", icon: "☪️" },
  { id: "ayub", name: "Hazrat Ayub (AS)", category: "Prophets", icon: "🌱" },
  { id: "yunus", name: "Hazrat Yunus (AS)", category: "Prophets", icon: "🐋" },
  { id: "idris", name: "Hazrat Idris (AS)", category: "Prophets", icon: "📜" },
  { id: "ilyas", name: "Hazrat Ilyas (AS)", category: "Prophets", icon: "⚡" },
  { id: "zakariya", name: "Hazrat Zakariya (AS)", category: "Prophets", icon: "🌸" },
  { id: "yahya", name: "Hazrat Yahya (AS)", category: "Prophets", icon: "🕊️" },
  { id: "abubakar", name: "Hazrat Abu Bakr (RA)", category: "Sahaba", icon: "🌟" },
  { id: "umar", name: "Hazrat Umar (RA)", category: "Sahaba", icon: "⚔️" },
  { id: "uthman", name: "Hazrat Uthman (RA)", category: "Sahaba", icon: "📖" },
  { id: "ali", name: "Hazrat Ali (RA)", category: "Sahaba", icon: "🦁" },
  { id: "bilal", name: "Hazrat Bilal (RA)", category: "Sahaba", icon: "🎙️" },
  { id: "khadijah", name: "Hazrat Khadijah (RA)", category: "Sahaba", icon: "💎" },
  { id: "aisha", name: "Hazrat Aisha (RA)", category: "Sahaba", icon: "📚" },
  { id: "fatimah", name: "Hazrat Fatimah (RA)", category: "Sahaba", icon: "🌹" },
  { id: "hamza", name: "Hazrat Hamza (RA)", category: "Sahaba", icon: "🛡️" },
  { id: "salman", name: "Hazrat Salman Farsi (RA)", category: "Sahaba", icon: "🗺️" },
  { id: "uwais", name: "Hazrat Uwais Qarni (RA)", category: "Sahaba", icon: "🤲" },
  { id: "ashabkahf", name: "Ashab-e-Kahf", category: "Islamic Events", icon: "🐕" },
  { id: "miraaj", name: "Shab-e-Miraaj", category: "Islamic Events", icon: "🌙" },
  { id: "badr", name: "Ghazwa-e-Badr", category: "Islamic Events", icon: "⚔️" },
  { id: "uhud", name: "Ghazwa-e-Uhud", category: "Islamic Events", icon: "🏔️" },
  { id: "hijra", name: "Hijra to Madinah", category: "Islamic Events", icon: "🏙️" },
  { id: "fathMakkah", name: "Fatah Makkah", category: "Islamic Events", icon: "🕌" },
  { id: "ashura", name: "Karbala — Hazrat Hussain (RA)", category: "Islamic Events", icon: "🌹" },
];

const CATS = ["All", "Prophets", "Sahaba", "Islamic Events"];const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Inter:wght@300;400;500;600;700&display=swap');
  * { box-sizing:border-box; margin:0; padding:0; }
  .it-root { min-height:100vh; background:#0d2818; font-family:'Inter',sans-serif; color:#f5f0e0; }
  .it-header { background:linear-gradient(180deg,#0a1f12 0%,#0d2818 100%); border-bottom:1px solid #c9a84c30; padding:0 24px; }
  .it-header-inner { max-width:1200px; margin:0 auto; display:flex; align-items:center; justify-content:space-between; padding:20px 0; }
  .it-logo { font-family:'Amiri',serif; font-size:28px; font-weight:700; color:#c9a84c; letter-spacing:1px; }
  .it-logo-sub { font-size:10px; letter-spacing:2px; text-transform:uppercase; color:#6a9a72; margin-top:2px; }
  .it-bismillah { font-family:'Amiri',serif; font-size:16px; color:#c9a84c; opacity:0.8; }
  .it-hero { background:linear-gradient(160deg,#0a1f12 0%,#0d2818 50%,#0a1f12 100%); padding:48px 24px 40px; text-align:center; position:relative; overflow:hidden; }
  .it-hero::before { content:''; position:absolute; top:-100px; left:50%; transform:translateX(-50%); width:400px; height:400px; background:radial-gradient(circle,#c9a84c15 0%,transparent 70%); border-radius:50%; }
  .it-hero-arabic { font-family:'Amiri',serif; font-size:28px; color:#c9a84c; margin-bottom:8px; opacity:0.9; }
  .it-hero-title { font-family:'Amiri',serif; font-size:clamp(32px,6vw,56px); font-weight:700; color:#f5f0e0; line-height:1.2; margin-bottom:12px; }
  .it-hero-title span { color:#c9a84c; }
  .it-hero-sub { font-size:14px; color:#8ab890; line-height:1.7; max-width:480px; margin:0 auto 32px; }
  .it-hero-badge { display:inline-flex; align-items:center; gap:8px; background:#c9a84c15; border:1px solid #c9a84c40; border-radius:20px; padding:8px 18px; font-size:12px; color:#c9a84c; letter-spacing:1px; }
  .it-ornament { display:flex; align-items:center; gap:12px; margin:0 auto 32px; max-width:280px; }
  .it-orn-line { flex:1; height:1px; background:linear-gradient(90deg,transparent,#c9a84c60,transparent); }
  .it-orn-icon { color:#c9a84c; font-size:14px; }
  .it-body { max-width:1200px; margin:0 auto; padding:32px 24px 60px; }
  .it-controls { display:flex; gap:10px; margin-bottom:20px; flex-wrap:wrap; align-items:center; }
  .it-search { flex:1; min-width:180px; background:#1a3a22; border:1px solid #c9a84c30; border-radius:10px; padding:11px 16px; font-size:14px; font-family:'Inter',sans-serif; color:#f5f0e0; outline:none; transition:border-color .2s; }
  .it-search:focus { border-color:#c9a84c; }
  .it-search::placeholder { color:#4a7a52; }
  .it-cats { display:flex; gap:7px; flex-wrap:wrap; }
  .it-cat { padding:8px 14px; border-radius:20px; border:1px solid #c9a84c30; background:transparent; color:#6a9a72; font-size:12px; font-weight:600; cursor:pointer; transition:all .2s; font-family:'Inter',sans-serif; white-space:nowrap; }
  .it-cat.active { background:#c9a84c; border-color:#c9a84c; color:#0d2818; }
  .it-count { font-size:12px; color:#4a7a52; margin-bottom:16px; }
  .it-layout { display:flex; gap:20px; align-items:flex-start; }
  .it-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(150px,1fr)); gap:12px; flex:1; }
  .it-sidebar { display:grid; grid-template-columns:1fr 1fr; gap:8px; width:290px; flex-shrink:0; max-height:80vh; overflow-y:auto; padding-right:2px; }
  .it-sidebar::-webkit-scrollbar { width:3px; }
  .it-sidebar::-webkit-scrollbar-thumb { background:#c9a84c40; border-radius:4px; }
  .it-card { background:#1a3a22; border:1px solid #c9a84c20; border-radius:14px; padding:20px 14px; cursor:pointer; transition:all .25s cubic-bezier(.34,1.56,.64,1); text-align:center; }
  .it-card:hover { transform:translateY(-4px); border-color:#c9a84c60; box-shadow:0 8px 28px #00000030; }
  .it-card.active { background:linear-gradient(135deg,#c9a84c,#a07830); border-color:#c9a84c; }
  .it-card-icon { font-size:28px; margin-bottom:8px; }
  .it-card-name { font-size:12px; font-weight:600; color:#d4c9a0; line-height:1.4; }
  .it-card.active .it-card-name { color:#0d2818; }
  .it-card-cat { font-size:10px; color:#4a7a52; margin-top:4px; }
  .it-card.active .it-card-cat { color:#0d2818; opacity:0.7; }
  .it-scard { background:#1a3a22; border:1px solid #c9a84c20; border-radius:10px; padding:10px 8px; cursor:pointer; transition:all .2s; text-align:center; display:flex; flex-direction:column; align-items:center; gap:5px; min-height:68px; justify-content:center; }
  .it-scard:hover { border-color:#c9a84c60; }
  .it-scard.active { background:linear-gradient(135deg,#c9a84c,#a07830); border-color:#c9a84c; }
  .it-scard-icon { font-size:18px; }
  .it-scard-name { font-size:10px; font-weight:600; color:#d4c9a0; line-height:1.3; }
  .it-scard.active .it-scard-name { color:#0d2818; }
  .it-detail { flex:1; min-width:0; }
  .it-story-hero { background:linear-gradient(135deg,#0a1f12,#1a3a22); border:1px solid #c9a84c30; border-radius:18px; padding:28px; margin-bottom:14px; position:relative; overflow:hidden; }
  .it-story-hero::after { content:''; position:absolute; top:-40px; right:-40px; width:150px; height:150px; background:radial-gradient(circle,#c9a84c15,transparent 70%); }
  .it-story-top { display:flex; align-items:center; gap:16px; margin-bottom:16px; position:relative; z-index:1; }
  .it-story-icon-wrap { width:64px; height:64px; background:#c9a84c15; border:1px solid #c9a84c40; border-radius:16px; display:flex; align-items:center; justify-content:center; font-size:30px; flex-shrink:0; }
  .it-story-name { font-family:'Amiri',serif; font-size:24px; font-weight:700; color:#c9a84c; }
  .it-story-cat { font-size:11px; color:#6a9a72; margin-top:4px; letter-spacing:1px; text-transform:uppercase; }
  .it-story-tagline { font-family:'Amiri',serif; font-size:15px; font-style:italic; color:#8ab890; position:relative; z-index:1; line-height:1.6; }
  .it-tabs { display:flex; gap:7px; margin-bottom:14px; }
  .it-tab { padding:8px 16px; border-radius:8px; border:1px solid #c9a84c30; background:transparent; color:#6a9a72; font-size:12px; font-weight:600; cursor:pointer; transition:all .2s; font-family:'Inter',sans-serif; }
  .it-tab.active { background:#c9a84c; border-color:#c9a84c; color:#0d2818; }
  .it-section { background:#1a3a22; border:1px solid #c9a84c20; border-radius:14px; padding:22px; margin-bottom:12px; }
  .it-section-title { font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:1.5px; color:#c9a84c; margin-bottom:14px; }
  .it-story-text { font-family:'Amiri',serif; font-size:16px; color:#d4c9a0; line-height:1.9; }
  .it-story-text p { margin-bottom:12px; }
  .it-story-text p:last-child { margin-bottom:0; }
  .it-lesson-row { display:flex; gap:10px; margin-bottom:10px; align-items:flex-start; }
  .it-lesson-dot { width:22px; height:22px; background:#c9a84c; border-radius:6px; display:flex; align-items:center; justify-content:center; font-size:10px; font-weight:800; color:#0d2818; flex-shrink:0; }
  .it-lesson-text { font-size:13px; color:#d4c9a0; line-height:1.6; }
  .it-dua-box { background:#0d2818; border:1px solid #c9a84c40; border-radius:10px; padding:18px; text-align:center; }
  .it-dua-arabic { font-family:'Amiri',serif; font-size:22px; color:#c9a84c; margin-bottom:8px; line-height:1.8; }
  .it-dua-trans { font-size:12px; color:#8ab890; font-style:italic; }
  .it-loading { background:#1a3a22; border:1px solid #c9a84c20; border-radius:18px; padding:56px 32px; text-align:center; }
  .it-loading-icon { font-size:44px; margin-bottom:14px; }
  .it-loading-title { font-family:'Amiri',serif; font-size:20px; color:#c9a84c; margin-bottom:6px; }
  .it-loading-sub { font-size:12px; color:#4a7a52; }
  .it-footer { text-align:center; padding:24px; font-size:11px; color:#2a5a32; border-top:1px solid #c9a84c20; letter-spacing:1px; }
  @media(max-width:768px){
    .it-layout { flex-direction:column; }
    .it-sidebar { width:100%; max-height:none; grid-template-columns:repeat(3,1fr); }
    .it-body { padding:24px 18px 40px; }
    .it-hero { padding:36px 18px 32px; }
    .it-header { padding:0 18px; }
  }
`;export default function IslamicTales() {
  const [selected, setSelected] = useState(null);
  const [storyData, setStoryData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [cat, setCat] = useState("All");
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("story");

  const filtered = stories.filter(s => {
    const ok = s.name.toLowerCase().includes(search.toLowerCase());
    if (!ok) return false;
    if (cat === "All") return true;
    return s.category === cat;
  });

  const loadStory = async (story) => {
    setSelected(story);
    setStoryData(null);
    setLoading(true);
    setTab("story");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          messages: [{
            role: "user",
            content: `Write an Islamic story about ${story.name}. Format EXACTLY like this, no extra text:

TAGLINE: [one inspiring line about this person]

STORY:
[3-4 paragraphs telling their life story in a beautiful, respectful, engaging way]

LESSONS:
[lesson 1]
[lesson 2]
[lesson 3]
[lesson 4]

DUA_ARABIC: [a short relevant dua in Arabic]
DUA_TRANSLATION: [English translation of the dua]`
          }]
        })
      });
      const data = await res.json();
      const text = data.content.map(i => i.text || "").join("").trim();
      const lines = text.split("\n");
      let tagline = "", storyLines = [], lessons = [], duaArabic = "", duaTrans = "", section = "";
      for (let line of lines) {
        const t = line.trim();
        if (t.startsWith("TAGLINE:")) { tagline = t.replace("TAGLINE:", "").trim(); }
        else if (t === "STORY:") { section = "story"; }
        else if (t === "LESSONS:") { section = "lessons"; }
        else if (t.startsWith("DUA_ARABIC:")) { duaArabic = t.replace("DUA_ARABIC:", "").trim(); section = ""; }
        else if (t.startsWith("DUA_TRANSLATION:")) { duaTrans = t.replace("DUA_TRANSLATION:", "").trim(); }
        else if (section === "story" && t) { storyLines.push(t); }
        else if (section === "lessons" && t) { lessons.push(t); }
      }
      setStoryData({ tagline, story: storyLines.join("\n"), lessons, duaArabic, duaTrans });
    } catch { setStoryData({ error: true }); }
    setLoading(false);
  };

  return (
    <>
      <style>{styles}</style>
      <div className="it-root">
        <div className="it-header">
          <div className="it-header-inner">
            <div>
              <div className="it-logo">✦ IslamicTales</div>
              <div className="it-logo-sub">Stories of Faith & Wisdom</div>
            </div>
            <div className="it-bismillah">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْم</div>
          </div>
        </div>
        <div className="it-hero">
          <div className="it-hero-arabic">قَصَصُ الإِسْلَام</div>
          <h1 className="it-hero-title">Stories of the<br /><span>Prophets & Companions</span></h1>
          <p className="it-hero-sub">Discover the beautiful lives of Prophets, Sahaba, and great moments in Islamic history — completely free, for the sake of Allah.</p>
          <div className="it-hero-badge">🤲 Completely Free — Lillahi Ta'ala</div>
          <div className="it-ornament" style={{marginTop:28}}>
            <div className="it-orn-line"/>
            <div className="it-orn-icon">✦</div>
            <div className="it-orn-line"/>
          </div>
        </div>
        <div className="it-body">
          <div className="it-controls">
            <input className="it-search" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} />
            <div className="it-cats">
              {CATS.map(c => <button key={c} className={`it-cat${cat === c ? " active" : ""}`} onClick={() => setCat(c)}>{c}</button>)}
            </div>
          </div>
          <div className="it-count">{filtered.length} stories — all free</div>
          <div className="it-layout">
            {selected ? (
              <div className="it-sidebar">
                {filtered.map(s => (
                  <div key={s.id} className={`it-scard${selected.id === s.id ? " active" : ""}`} onClick={() => loadStory(s)}>
                    <span className="it-scard-icon">{s.icon}</span>
                    <span className="it-scard-name">{s.name}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="it-grid">
                {filtered.map(s => (
                  <div key={s.id} className="it-card" onClick={() => loadStory(s)}>
                    <div className="it-card-icon">{s.icon}</div>
                    <div className="it-card-name">{s.name}</div>
                    <div className="it-card-cat">{s.category}</div>
                  </div>
                ))}
              </div>
            )}
            {selected && (
              <div className="it-detail">
                {loading ? (
                  <div className="it-loading">
                    <div className="it-loading-icon">{selected.icon}</div>
                    <div className="it-loading-title">{selected.name}</div>
                    <div className="it-loading-sub">Loading story...</div>
                  </div>
                ) : storyData?.error ? (
                  <div className="it-loading">
                    <div className="it-loading-title" style={{color:"#e94560"}}>Try again</div>
                  </div>
                ) : storyData ? (
                  <>
                    <div className="it-story-hero">
                      <div className="it-story-top">
                        <div className="it-story-icon-wrap">{selected.icon}</div>
                        <div>
                          <div className="it-story-name">{selected.name}</div>
                          <div className="it-story-cat">{selected.category}</div>
                        </div>
                      </div>
                      {storyData.tagline && <div className="it-story-tagline">"{storyData.tagline}"</div>}
                    </div>
                    <div className="it-tabs">
                      <button className={`it-tab${tab === "story" ? " active" : ""}`} onClick={() => setTab("story")}>📖 Story</button>
                      <button className={`it-tab${tab === "lessons" ? " active" : ""}`} onClick={() => setTab("lessons")}>💡 Lessons</button>
                      <button className={`it-tab${tab === "dua" ? " active" : ""}`} onClick={() => setTab("dua")}>🤲 Dua</button>
                    </div>
                    {tab === "story" && (
                      <div className="it-section">
                        <div className="it-section-title">📖 Life Story</div>
                        <div className="it-story-text">
                          {storyData.story.split("\n").filter(p => p.trim()).map((para, i) => <p key={i}>{para}</p>)}
                        </div>
                      </div>
                    )}
                    {tab === "lessons" && (
                      <div className="it-section">
                        <div className="it-section-title">💡 Lessons We Learn</div>
                        {storyData.lessons.map((l, i) => (
                          <div key={i} className="it-lesson-row">
                            <div className="it-lesson-dot">{i + 1}</div>
                            <div className="it-lesson-text">{l}</div>
                          </div>
                        ))}
                      </div>
                    )}
                    {tab === "dua" && (
                      <div className="it-section">
                        <div className="it-section-title">🤲 Related Dua</div>
                        <div className="it-dua-box">
                          {storyData.duaArabic && <div className="it-dua-arabic">{storyData.duaArabic}</div>}
                          {storyData.duaTrans && <div className="it-dua-trans">{storyData.duaTrans}</div>}
                        </div>
                      </div>
                    )}
                  </>
                ) : null}
              </div>
            )}
          </div>
        </div>
        <div className="it-footer">ISLAMICTALES · FREE FOREVER · FOR THE SAKE OF ALLAH 🤲</div>
      </div>
    </>
  );
}