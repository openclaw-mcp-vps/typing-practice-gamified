export default function Home() {
  const faqs = [
    {
      q: "What content can I type?",
      a: "Classic books, open-source code, news articles, and custom text — all curated for skill-building."
    },
    {
      q: "How does the RPG progression work?",
      a: "Earn XP for every session, unlock character classes, badges, and climb global leaderboards as you improve."
    },
    {
      q: "Can I cancel my subscription anytime?",
      a: "Yes. Cancel with one click from your dashboard — no questions asked, no hidden fees."
    }
  ];

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          ⚔️ Level up your typing — RPG style
        </div>
        <h1 className="text-5xl font-extrabold text-white leading-tight mb-6">
          Type Faster.<br />
          <span className="text-[#58a6ff]">Level Up.</span> Compete.
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Practice typing with real books, code snippets, and articles. Earn XP, unlock classes, and challenge others — all in one gamified platform.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors"
          >
            Start Premium — $5/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-3 rounded-lg transition-colors"
          >
            Learn More
          </a>
        </div>
        <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto text-center">
          {[
            ["10k+", "Active Typists"],
            ["500+", "Texts Available"],
            ["#1", "Typing RPG"]
          ].map(([stat, label]) => (
            <div key={label} className="bg-[#161b22] border border-[#30363d] rounded-xl p-4">
              <div className="text-2xl font-bold text-[#58a6ff]">{stat}</div>
              <div className="text-xs text-[#8b949e] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center relative">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#58a6ff] text-[#0d1117] text-xs font-bold px-3 py-1 rounded-full">
            MOST POPULAR
          </div>
          <h3 className="text-xl font-bold text-white mb-1">Premium</h3>
          <div className="text-4xl font-extrabold text-[#58a6ff] my-4">
            $5<span className="text-lg text-[#8b949e] font-normal">/mo</span>
          </div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited typing sessions",
              "Full book & code library",
              "RPG classes & XP system",
              "Global leaderboards",
              "Real-time WPM analytics",
              "Weekly competitions"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Premium
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} TypeQuest. All rights reserved.
      </footer>
    </main>
  );
}
