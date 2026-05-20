export default function LogoStrip() {
  const brands = [
    "Stripe", "Vercel", "Linear", "Notion", "Figma",
    "Loom", "Retool", "Supabase", "Resend", "Clerk",
  ];

  return (
    <section className="py-16 border-y border-white/5 overflow-hidden">
      <p className="text-center text-sm text-gray-600 uppercase tracking-widest mb-10">
        Trusted by teams at
      </p>
      <div className="relative flex">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...brands, ...brands].map((brand, i) => (
            <span
              key={i}
              className="mx-12 text-lg font-bold text-gray-700 hover:text-gray-400 transition-colors duration-300 cursor-default select-none tracking-tight"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
