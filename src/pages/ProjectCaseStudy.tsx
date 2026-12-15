import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { EvidencePreview } from "@/components/projects/EvidencePreview";
import { DocumentArchitecture } from "@/components/projects/DocumentArchitecture";
import { professional } from "@/data/professional";
import NotFound from "@/pages/NotFound";

export default function ProjectCaseStudy() {
  const { projectId } = useParams();
  const project = professional.projects.find((item) => item.id === projectId && item.route);
  if (!project) return <NotFound />;
  const isDocument = project.id === "document-intelligence";
  const isSecurity = project.id === "autofix-ai";
  const sections = project.caseSections ?? [];
  return (
    <article className={`page content-width case-study editorial-case${isDocument ? " case-document" : ""}`}>
      <p className="case-back"><Link className="text-link" to="/projects"><ArrowLeft aria-hidden="true" /> Selected work</Link></p>
      <header className="case-heading">
        <div>
          <p className="eyebrow">Case study {isDocument ? "01 / Retrieval engineering" : isSecurity ? "02 / Agentic automation" : `/ ${project.category}`}</p>
          <h1>{project.title.split(" — ")[0]}{project.title.includes(" — ") && <span className="case-subtitle"> — {project.title.split(" — ").slice(1).join(" — ")}</span>}</h1>
          <p className="case-proposition">{project.summary}</p>
          <ul className="tag-list case-tags" aria-label="Project technologies">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        <div className="case-opening case-brief">
          <div><h2>The problem</h2><p>{project.problem}</p></div>
          <div><h2>My ownership</h2><p>{project.contribution}</p></div>
          <div><h2>Delivery</h2><p>{project.employer} · {project.status}</p></div>
        </div>
      </header>
      {isDocument ? <>
        <section className="proof-grid case-proof" aria-label="Document project evidence">
          <div><span>Proof point</span><strong>40% → 76%</strong><b>LLM-judged answer accuracy</b><p>Codex-judged answer accuracy on the same approximately 100 queries.</p></div>
          <div><span>Proof point</span><strong>24 stages</strong><b>Document pipeline design</b><p>Specified across 12 logical modules.</p></div>
          <div><span>Proof point</span><strong>7 / 7 checks</strong><b>Scoped integration tests</b><p>Scoped PostgreSQL and MinIO invoice retrieval checks.</p></div>
        </section>
        <section className="editorial-section case-story"><p className="eyebrow">01 / Diagnosis</p><h2>The retrieval layer was returning the wrong kind of evidence.</h2><div className="diagnosis-row"><div className="diagnosis-number"><strong>434 / 496</strong><span>stored chunks were single characters</span></div><div><p>{sections[2]?.detail}</p><p className="diagnosis-takeaway"><strong>Takeaway:</strong> A relevant search result must lead to readable source content, not an isolated character.</p></div></div></section>
        <section className="editorial-section case-story"><p className="eyebrow">02 / System path</p><h2>A pipeline that protects evidence before generation.</h2><p>{sections[3]?.detail}</p><div className="case-flow">{[["Secure intake", "Source files and integrity checks"], ["Native extraction", "Extract document content"], ["Canonicalize", "Normalize and preserve provenance"], ["Hybrid retrieval", "Lexical and vector candidates"], ["Rerank → model", "Prioritize context for extraction"]].map(([step, detail], i) => <div key={step}><small>0{i + 1}</small><strong>{step}</strong><p>{detail}</p></div>)}</div><p className="case-callout">The 24-stage, 12-module architecture describes the design; it does not establish end-to-end acceptance.</p></section>
        <section className="editorial-section case-story"><p className="eyebrow">03 / What changed</p><h2>Three changes to context selection.</h2><div className="case-decisions"><div><span>A</span><h3>Rerank the candidates</h3><p>{sections[0]?.detail}</p></div><div><span>B</span><h3>Adapt chunk boundaries</h3><p>Fixed chunk boundaries could separate information needed together, so I introduced adaptive chunking. No separate accuracy gain or speedup was measured.</p></div><div><span>C</span><h3>Skip unnecessary search</h3><p>For parsed documents under 1,000 tokens, I designed a path that attached the content directly to the extraction query, bypassing the index search. This was separate from the reranker experiment.</p></div></div></section>
        <section className="editorial-section case-story"><p className="eyebrow">04 / Validation</p><h2>What the evidence supports.</h2><div className="story-split"><p>{sections[3]?.detail}</p><div className="validation-boundaries"><p className="eyebrow">Boundaries</p><p>The 40% → 76% result is Codex-judged answer accuracy on the same approximately 100 queries. The scoped integration checks do not establish a fix for the receipt or end-to-end acceptance. No human-rated benchmark or latency improvement was established.</p></div></div><div className="case-preview"><EvidencePreview /></div><DocumentArchitecture /></section>
      </> : isSecurity ? <>
        <section className="editorial-section case-story"><p className="eyebrow">01 / From finding to review</p><h2>Automate the handoffs. Keep approval explicit.</h2><p>{sections[0]?.detail}</p><div className="case-flow">{[["Finding", "Scan results identified"], ["Ticket", "Acceptance and deadlines"], ["Ask mode", "Discuss suggested fixes"], ["Beta Autofix", "Generate and test a patch"], ["Human review", "Developer reviews the PR"]].map(([step, detail], i) => <div key={step}><small>0{i + 1}</small><strong>{step}</strong><p>{detail}</p></div>)}</div></section>
        <section className="editorial-section case-story"><p className="eyebrow">02 / Ticket workflow</p><h2>A deadline is not a fixed state.</h2><div className="story-split"><p>{sections[1]?.detail}</p><div className="deadline-list"><span>Critical <strong>7 days</strong></span><span>High <strong>10 days</strong></span><span>Medium <strong>15–20 days</strong></span><span>Low <strong>30 days</strong></span></div></div></section>
        <section className="editorial-section case-story"><p className="eyebrow">03 / AI-assisted remediation</p><h2>An agent that proposes; a developer who decides.</h2><div className="story-split"><div className="security-modes"><div><p className="eyebrow">Ask mode</p><p>Developers could discuss a finding and review suggested fixes.</p></div><div><p className="eyebrow">Beta Autofix</p><p>With developer authorization, the agent cloned the repository, applied and tested a proposed patch, pushed a new branch and opened a pull request for review.</p></div></div><div className="validation-boundaries"><p className="eyebrow">Implementation &amp; validation</p><ul className="tag-list case-tags"><li>LangGraph</li><li>OpenAI API</li><li>Anthropic API</li></ul><p>{sections[3]?.detail}</p></div></div></section>
        <section className="editorial-section case-story"><p className="eyebrow">04 / Outcome and limits</p><h2>The workflow ran. The hard cases remained.</h2><div className="story-split"><p>During testing, the beta agent generated patches and opened pull requests for developer review.</p><div className="validation-boundaries"><p className="eyebrow">Limits &amp; scope</p><p>Complex vulnerabilities remained difficult; the result does not establish a merge rate or remediation accuracy.</p></div></div></section>
      </> : sections.map((section, index) => <section className="editorial-section case-story" key={section.title}><p className="eyebrow">0{index + 1} / Project detail</p><h2>{section.title}.</h2><p>{section.detail}</p></section>)}
      <section className="case-evidence" aria-labelledby="evidence-title"><div><h2 id="evidence-title">Project evidence.</h2><p>{project.evidence.accessNote}</p></div><Link className="text-link" to="/contact">Discuss the engineering <ArrowRight aria-hidden="true" /></Link></section>
    </article>
  );
}
