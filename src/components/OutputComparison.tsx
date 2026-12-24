const SAMPLE_LINES = (
  <>
    Personal notes — 13 November
    <br />
    <br />
    - Pack a letter to Asha
    <br />
    - Revision points on light and shade
    <br />- A short journal after the evening walk
  </>
);

function HandwritingSheet() {
  return (
    <article className="compare-sheet is-lined">
      <div className="compare-hand-latin">{SAMPLE_LINES}</div>
    </article>
  );
}

function PrintSheet() {
  return (
    <article className="compare-sheet is-print">
      <div className="compare-print-latin">{SAMPLE_LINES}</div>
    </article>
  );
}

export function OutputComparison() {
  return (
    <section className="section output-comparison" id="output-comparison">
      <h2>Before and after: a page of personal notes</h2>
      <div className="compare-pair">
        <div className="compare-row">
          <figure className="compare-card">
            <figcaption className="compare-label">Print-font page</figcaption>
            <PrintSheet />
          </figure>
          <figure className="compare-card">
            <figcaption className="compare-label">Handwriting-style page</figcaption>
            <HandwritingSheet />
          </figure>
        </div>
      </div>
    </section>
  );
}
