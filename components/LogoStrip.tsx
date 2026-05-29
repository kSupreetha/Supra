export default function LogoStrip() {
  const stack = [
    "React", "Next.js", "TypeScript", "Tailwind CSS",
    "Figma", "React Native", "Node.js", "Supabase", "Vercel", "Firebase",
  ];

  return (
    <section className="py-16 border-y border-white/5 overflow-hidden">
      <p className="text-center text-sm text-gray-600 uppercase tracking-widest mb-10">
        Technologies I work with
      </p>
      <div className="relative flex">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...stack, ...stack].map((tech, i) => (
            <span
              key={i}
              className="mx-12 text-lg font-bold text-gray-700 hover:text-gray-400 transition-colors duration-300 cursor-default select-none tracking-tight"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
