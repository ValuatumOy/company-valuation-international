import Image from "next/image";

// Every figure below is taken from /reports/nvidia-english-example.pdf (pages 1, 9, 12 and 16).
const scenarios = [
  { name: "Pessimistic", value: "2,413.6", height: 112 },
  { name: "Base", value: "2,718.2", height: 126 },
  { name: "Optimistic", value: "3,022.8", height: 140 },
];
const methods = [
  { name: "Discounted cash flow", value: "2,718.2", role: "Primary method" },
  { name: "Economic value added", value: "2,718.2", role: "Checks the same model" },
  { name: "Reported equity", value: "157.3", role: "Accounting reference only" },
];
const margins = ["Margin −5 pp", "As forecast", "Margin +5 pp"];
const sensitivity = [
  { revenue: "90%", values: ["2,179.9", "2,454.0", "2,728.1"] },
  { revenue: "100%", values: ["2,413.6", "2,718.2", "3,022.8"] },
  { revenue: "110%", values: ["2,647.3", "2,982.4", "3,317.4"] },
];

export function ReportPreview() {
  return (
    <>
      <div className="report-preview">
        <section>
          <h3>A value range</h3>
          <p>Scenarios show how far the estimate can move.</p>
          <ul className="preview-scenarios">
            {scenarios.map((item) => (
              <li key={item.name}>
                <strong>{item.value}</strong>
                <span className="preview-bar" style={{ height: item.height }} aria-hidden="true" />
                <span>{item.name}</span>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h3>History next to the forecast</h3>
          <p>Compare the assumed growth and margin with reported years.</p>
          <Image
            src="/reports/nvidia-history-forecast.webp"
            alt="Chart of revenue bars and operating margin line: reported years 2020–2026, then forecast years 2027–2036"
            width={1229}
            height={511}
            sizes="(max-width: 800px) 90vw, 560px"
          />
        </section>
        <section>
          <h3>Methods compared</h3>
          <p>See which method carries the result and which only checks it.</p>
          <table className="preview-table">
            <thead><tr><th scope="col">Method</th><th scope="col">Equity value</th></tr></thead>
            <tbody>
              {methods.map((item) => (
                <tr key={item.name}>
                  <th scope="row">{item.name}<span>{item.role}</span></th>
                  <td>{item.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <section>
          <h3>What a change does to the value</h3>
          <p>Test lower or higher revenue and operating margin.</p>
          <table className="preview-table">
            <thead>
              <tr>
                <th scope="col">Revenue</th>
                {margins.map((margin) => <th scope="col" key={margin}>{margin}</th>)}
              </tr>
            </thead>
            <tbody>
              {sensitivity.map((row) => (
                <tr key={row.revenue}>
                  <th scope="row">{row.revenue}</th>
                  {row.values.map((value) => <td key={value}>{value}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
      <p className="preview-source">
        From the NVIDIA sample report, USD billion. Its forecast and scenarios are illustrative. Contents vary with the data available for each company.
      </p>
    </>
  );
}
