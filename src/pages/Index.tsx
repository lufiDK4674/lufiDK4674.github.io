import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Portrait } from "@/components/profile/Portrait";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ResumeDownload } from "@/components/profile/ResumeDownload";
import { ExperienceList } from "@/components/profile/ExperienceList";
import { Button } from "@/components/ui/button";
import { professional } from "@/data/professional";
export default function Index() {
  const featured = professional.projects.filter((project) => project.featured).sort((a, b) => ["document-intelligence", "autofix-ai", "vidyavaani"].indexOf(a.id) - ["document-intelligence", "autofix-ai", "vidyavaani"].indexOf(b.id));
  const current = professional.experience.find((role) => role.end === null);
  return (
    <div className="page-home content-width">
      <section className="unified-hero" aria-labelledby="intro-title">
        <div className="unified-hero-copy">
          <p className="eyebrow">Hello / Applied AI engineering</p>
          <h1 id="intro-title">Hi, I’m Divyanshu.</h1>
          <p className="intro-summary">I’m an AI Engineer and Applied AI Engineer. I build independently and with teams, bringing adaptability, agile collaboration, clear communication, and problem-solving to every project.</p>
          <h2>I build AI systems that work with real data.</h2>
          <p className="hero-summary">{professional.site.heroSummary}</p>
          <div className="hero-actions">
            <Button asChild className="button button-primary"><Link to="/projects">Explore selected work <ArrowRight aria-hidden="true" /></Link></Button>
            <ResumeDownload compact />
          </div>
          <p className="hero-availability">Open to AI / GenAI roles · Hyderabad, India · Remote, hybrid &amp; on-site across India</p>
          {current && <p className="hero-current-role">Currently {current.title} at {current.organization}.</p>}
        </div>
        <Portrait className="intro-portrait" hero />
        <div className="system-panel" aria-label="Document retrieval workflow">
          <p className="system-label">System trace / document retrieval</p><p className="system-flow-label">Source → Retrieve → Rerank → Answer</p>
          <div className="system-grid">
            <div><small>01 / Source</small><strong>Document intake</strong><span>Extract and canonicalize</span></div>
            <div><small>02 / Search</small><strong>Hybrid candidates</strong><span>Lexical + vector retrieval</span></div>
            <div><small>03 / Rerank</small><strong>Qwen 0.6B</strong><span>Prioritize relevant context</span></div>
            <div><small>04 / Answer</small><strong>Local model</strong><span>Evidence to structured data</span></div>
          </div>
          <div className="system-result"><strong>40% → 76%</strong><span>Codex-judged answer accuracy on the same approximately 100 queries</span><small>Reranker / context design</small></div>
        </div>
      </section>
      <section
        className="section-block home-featured"
        aria-labelledby="featured-title"
      >
        <div className="section-heading-row">
          <div><p className="eyebrow">01 / Selected work</p><h2 id="featured-title">Systems, not toy demos.</h2></div>
          <p className="section-aside">Three projects. Clear ownership. Evidence attached.</p>
        </div>
        <div className="featured-grid">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        <div className="worklog"><span>Also in the worklog</span><p><Link to="/projects/lecture-management">Lecture Management &amp; Reminders</Link> · <Link to="/projects/esp32-prototype">ESP32 Sensor Reporting</Link> · <Link to="/projects?project=smart-vision-qc">Computer Vision QC</Link> · <Link to="/projects?project=swarm-robotics">Swarm Robotics</Link></p></div>
      </section>
      <section className="editorial-section home-capabilities" aria-labelledby="capabilities-title">
        <div className="editorial-heading"><div><p className="eyebrow">02 / How I work</p><h2 id="capabilities-title">Engineering starts before the model.</h2></div><p>I trace the path from raw inputs to model output, then test the seams where systems tend to fail.</p></div>
        <div className="capability-columns">
          <div><span>A</span><h3>Retrieval &amp; context</h3><p>Document ingestion · adaptive chunking · embeddings · hybrid search · reranking</p></div>
          <div><span>B</span><h3>Agents &amp; automation</h3><p>LangGraph · tool calling · structured outputs · human review</p></div>
          <div><span>C</span><h3>Backend &amp; data</h3><p>Python · FastAPI · REST APIs · PostgreSQL · Docker · MinIO</p></div>
          <div><span>D</span><h3>Models &amp; validation</h3><p>OpenAI and Anthropic APIs · Ollama · Qwen · LLM evaluation</p></div>
        </div>
        <div className="voice-row"><span>Voice &amp; connected systems</span><p>ElevenLabs · Raspberry Pi 5 · ESP32 · MQTT · Telegram bots</p></div>
        <Link className="text-link" to="/skills">Explore capabilities <ArrowRight aria-hidden="true" /></Link>
      </section>
      <section className="editorial-section" aria-labelledby="approach-title">
        <div className="editorial-heading"><div><p className="eyebrow">03 / Engineering loop</p><h2 id="approach-title">Make the failure legible.</h2></div><p>A practical sequence for taking a system from an unexpected result to a reviewed change.</p></div>
        <div className="approach-steps"><div><span>01</span><h3>Diagnose</h3><p>Follow the input across extraction, retrieval and application boundaries.</p></div><div><span>02</span><h3>Design</h3><p>Choose a practical change that addresses the identified failure.</p></div><div><span>03</span><h3>Validate</h3><p>Test the result and explain what the evidence does and does not establish.</p></div><div><span>04</span><h3>Hand over</h3><p>Document the behavior, ownership and remaining limits for the people using it.</p></div></div>
      </section>
      <section
        className="section-block home-experience"
        aria-labelledby="experience-title"
      >
        <div>
          <p className="eyebrow">04 / Experience</p><h2 id="experience-title">Where the systems were built.</h2>
          <Link className="text-link" to="/experience">
            Explore full experience <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div>
          <ExperienceList compact />
          <p className="overlap-note">{professional.overlapNote}</p>
        </div>
      </section>
      <section className="editorial-section home-about">
        <div><p className="eyebrow">05 / A little context</p><h2>From hardware to AI workflows.</h2><p>{professional.about.introduction}</p><p>I care about tracing failures across boundaries, choosing practical solutions and being clear about what the evidence supports.</p><Link className="text-link" to="/about">More about me <ArrowRight aria-hidden="true" /></Link></div>
        <div className="home-credentials"><p className="eyebrow">Education</p><h3>{professional.education.degree}</h3><p>{professional.education.institution} / {professional.education.startYear}–{professional.education.endYear}</p><strong>CGPA {professional.education.cgpa}</strong><div className="home-recognition"><p className="eyebrow">Selected recognition</p>{professional.achievements.map(item => <div key={item.event}><strong>{item.title} · {item.event}</strong><p>{item.detail}</p></div>)}</div></div>
      </section>

    </div>
  );
}
