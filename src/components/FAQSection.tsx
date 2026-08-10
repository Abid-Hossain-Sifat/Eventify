const faqs = [
  ["How do I book an event?", "Choose an event, select Book now, and follow the secure checkout steps. Your confirmation will arrive by email."],
  ["Can I get a refund?", "Refund policies vary by organizer and are shown on each event detail page before you book."],
  ["How can I host an event?", "Create an organizer account from your dashboard, add your event details, and publish when you are ready."],
]

export function FAQSection() {
  return (
    <section className="border border-white/5 bg-white/[0.01] p-8 md:p-12 rounded-3xl grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Need to know</p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl text-white">Questions, answered.</h2>
        <p className="mt-4 max-w-sm leading-relaxed text-zinc-400 font-sans">
          Everything you need to make your next experience easy from start to finish.
        </p>
      </div>
      <div className="border-t border-white/5">
        {faqs.map(([question, answer]) => (
          <details key={question} className="group border-b border-white/5 py-5 font-sans">
            <summary className="cursor-pointer list-none font-semibold text-white hover:text-primary transition-colors marker:hidden flex items-center justify-between">
              <span>{question}</span>
              <span className="text-xl text-primary transition-transform duration-300 group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 max-w-xl leading-relaxed text-zinc-400 font-sans">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
