import Ticker from "./Ticker";
export default function Natural() {
  return (
    <div className="natural">
      <nav><a href="/">Natural</a><a href="/urban">Urban</a></nav>
      <main>
        <h1>Grow with the earth.</h1>
        <p>Fresh air, quiet forests, and slow living.</p>
        <a className="btn" href="/urban">Visit the city →</a>
        <div className="grid">
          {["Forest","Garden","River"].map(t => <div className="card" key={t}><h3>{t}</h3><p>Rooted in nature.</p></div>)}
        </div>
      </main>
      <aside><Ticker items={["Fresh air","Quiet forests","Slow living"]} /></aside>
    </div>
  );
}
