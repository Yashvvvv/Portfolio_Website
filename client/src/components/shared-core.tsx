/** The AppStorys architecture: three native SDKs on one Kotlin core, behind one facade. */
export function SharedCore() {
  return (
    <div className="core">
      <div className="core-top">
        <div><b>Android</b><span>Compose UI</span></div>
        <div><b>Flutter</b><span>Dart widgets</span></div>
        <div><b>React Native</b><span>Native components</span></div>
      </div>
      <div className="core-door"><span>One facade</span></div>
      <div className="core-base">
        <b>Shared Kotlin core</b>
        <ul>
          <li>Networking on Ktor</li>
          <li>Campaign models</li>
          <li>Eligibility and triggers</li>
          <li>Event tracking</li>
          <li>Caching</li>
          <li>User identity</li>
        </ul>
      </div>
    </div>
  );
}
