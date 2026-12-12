import Reveal from "./reveal";

export default function SectionHeading({
  kicker,
  title,
  desc,
}: {
  kicker: string;
  title: string;
  desc?: string;
}) {
  return (
    <Reveal className="mb-12">
      <p className="kicker">{"// "}{kicker}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
        {title}
      </h2>
      {desc ? <p className="txt-dim mt-3 max-w-2xl">{desc}</p> : null}
    </Reveal>
  );
}
