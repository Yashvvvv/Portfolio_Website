/** What client apps run today (the two SDKs) and, below a dashed line, the core that could replace the duplicated logic. */
export function SdkMap() {
  return (
    <div className="sdks">
      <div className="sdks-top">
        <div>
          <h3>Android SDK</h3>
          <span>Kotlin, Jetpack Compose</span>
          <p>I built spin-the-wheel, scratch card, the picture-in-picture video player and multi-slide surveys.</p>
        </div>
        <div>
          <h3>Flutter SDK</h3>
          <span>Dart</span>
          <p>I port my Kotlin changes across, and added crash reporting and golden tests.</p>
        </div>
      </div>
      <div className="sdks-wire" aria-hidden />
      <div className="sdks-base">
        <h3>Shared Kotlin core <em>Alpha</em></h3>
        <p>Kotlin Multiplatform, for the logic each SDK repeats. Client apps still run the separate SDKs.</p>
      </div>
    </div>
  );
}
