import { CapabilityGroups } from "@/components/profile/CapabilityGroups";
export default function Skills() {
  return (
    <div className="page content-width">
      <header className="page-heading">
        <p className="eyebrow">Capabilities / Tools and practice</p>
        <h1>Engineering capabilities.</h1>
        <p>
          Applied AI, retrieval, backend systems and voice applications, with project evidence for each area.
        </p>
      </header>
      <CapabilityGroups />
    </div>
  );
}
