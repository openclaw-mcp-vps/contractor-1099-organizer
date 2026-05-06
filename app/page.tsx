export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Legal &amp; Compliance
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Auto-organize contractor payments for 1099s
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Stop scrambling every January. Track contractor payments across all platforms, auto-categorize expenses, and generate ready-to-file 1099 forms in minutes.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start for $15/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">No setup fees. Cancel anytime.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-20">
        {[
          { icon: '🔗', title: 'Multi-platform sync', desc: 'Connect PayPal, Venmo, Stripe, Gusto, and bank accounts in one place.' },
          { icon: '🗂️', title: 'Auto-categorization', desc: 'Payments are tagged by contractor, project, and expense type automatically.' },
          { icon: '📄', title: '1099 PDF generation', desc: 'Export IRS-ready 1099-NEC forms for every contractor above the $600 threshold.' }
        ].map(f => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-3">{f.icon}</div>
            <h3 className="text-white font-semibold mb-1">{f.title}</h3>
            <p className="text-[#8b949e] text-sm">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-3">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$15</p>
          <p className="text-[#8b949e] text-sm mb-6">/month · unlimited contractors</p>
          <ul className="text-left text-sm text-[#c9d1d9] space-y-2 mb-8">
            {[
              'Unlimited contractor profiles',
              'Connect 10+ payment platforms',
              'Automated payment categorization',
              '1099-NEC PDF generation',
              'Threshold alerts ($600 rule)',
              'Secure encrypted storage',
              'Priority email support'
            ].map(item => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: 'Which payment platforms do you support?',
              a: 'We support PayPal, Venmo, Stripe, Gusto, QuickBooks, and direct bank connections via Plaid. More integrations are added regularly.'
            },
            {
              q: 'Is my financial data secure?',
              a: 'Yes. All data is encrypted at rest and in transit. We use read-only API access and never store your banking credentials.'
            },
            {
              q: 'Can I file the 1099s directly from the app?',
              a: 'You can export IRS-ready 1099-NEC PDFs and CSV files. Direct e-filing integration is on our roadmap for Q2.'
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <p className="text-white font-semibold mb-2">{q}</p>
              <p className="text-[#8b949e] text-sm">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs">
        &copy; {new Date().getFullYear()} Contractor 1099 Organizer. All rights reserved.
      </footer>
    </main>
  )
}
