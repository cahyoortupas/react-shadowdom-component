import Ticker from "../Ticker";
export default function Urban() {
  return (
    <div className="urban">
      <nav><a href="/">Natural</a><a href="/urban">Urban</a></nav>
      <main>
        <h1>City never <span>sleeps.</span></h1>
        <p>Concrete, neon, and 3am energy.</p>
        <a className="btn" href="/">Back to nature →</a>
        <div className="grid">
          {["Streets","Subway","Skyline"].map(t => <div className="card" key={t}><h3>{t}</h3><p>Built for speed.</p></div>)}
        </div>
      </main>
      <aside><Ticker items={["Concrete","Neon","3am energy"]} /></aside>
    </div>
  );
}
