const contributions = [
  { repo: 'vllm-project/compressed-tensors', number: 937, domain: 'AI infrastructure', state: 'Merged', title: 'Remove an intermediate tensor copy', detail: 'Direct reads into pinned CPU memory for matching dtypes, with fallback paths for conversion and validation.' },
  { repo: 'petercorke/bdsim', number: 131, domain: 'Backend / testing', state: 'Merged', title: 'Restore diagram execution through an API', detail: 'Correct runner invocation and add FastAPI regression tests for invalid requests, subprocess failures and timeouts.' },
  { repo: 'aws-samples/sample-aws-genai-db-modernizer', number: 1106, domain: 'AI / data', state: 'Merged', title: 'Make database ranking evidence clearer', detail: 'Align OpenSearch pattern and signal explanations across report producers; add focused regression coverage.' },
  { repo: 'nexu-io/open-design', number: 8827, domain: 'Network reliability', state: 'Open', title: 'Release upstream sockets on disconnect', detail: 'Propagate browser cancellation to active proxy requests, suppress late responses and cover real socket disconnect cases.' },
  { repo: 'wokwi/avr8js', number: 189, domain: 'Developer tooling', state: 'Open', title: 'Correct SPI mode mapping', detail: 'Align CPOL and CPHA bit ordering with SPI mode numbering and repair test masks.' },
] as const;

export default function ContributionTimeline() {
  return <div className="contribution-timeline">
    <p className="overline">PUBLIC CONTRIBUTIONS / VERIFIED DEC 2026</p>
    <h3>Engineering across boundaries.</h3>
    <p className="system-description">Selected public pull requests. Status reflects the review at publication; follow each link for the current state and implementation evidence.</p>
    {contributions.map(item => <article key={item.repo} className="contribution-row">
      <div className="contribution-meta"><span>{item.domain}</span><span className="contribution-state">{item.state}</span></div>
      <div><h4>{item.title}</h4><p>{item.detail}</p><a href={'https://github.com/' + item.repo + '/pull/' + item.number} target="_blank" rel="noreferrer">{item.repo} #{item.number} ↗</a></div>
    </article>)}
    <p className="fine-print">Some contributions were AI-assisted; see the linked pull requests for implementation, validation and authorship context.</p>
  </div>;
}
