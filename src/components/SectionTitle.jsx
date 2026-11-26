import Reveal from "./Reveal";

export default function SectionTitle({ title, text }) {
  return (
    <div className="mx-auto mb-16 max-w-2xl text-center">
      <Reveal>
        <h2 className="text-3xl md:text-5xl">{title}</h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mt-5 text-lg text-muted">{text}</p>
      </Reveal>
    </div>
  );
}