type Props = {
  eyebrow: string;
  title: string;
  sub?: string;
  light?: boolean;
};

/** Consistent section intro: degree-mark eyebrow + H2 + optional subline. */
export default function SectionHeading({ eyebrow, title, sub, light }: Props) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
      <p className={`eyebrow justify-center ${light ? "text-leaf" : "text-leaf-dark"}`}>
        {eyebrow}
      </p>
      <h2
        className={`mt-3 font-display text-3xl font-extrabold tracking-tight md:text-4xl ${
          light ? "text-white" : "text-pine"
        }`}
      >
        {title}
      </h2>
      {sub && (
        <p className={`mt-4 text-lg ${light ? "text-white/75" : "text-slate-600"}`}>
          {sub}
        </p>
      )}
    </div>
  );
}
