import Reveal from './Reveal';

const highlights = [
  {
    icon: 'auto_awesome',
    title: 'Gen AI-first curriculum',
    description: 'Train with tools like ChatGPT, Midjourney, JasperAI, and other modern AI workflows.',
  },
  {
    icon: 'school',
    title: '73+ modules and 25+ certifications',
    description: 'Cover the full stack with structured modules and certification-ready learning.',
  },
  {
    icon: 'groups',
    title: 'Live sessions and offline cohorts',
    description: 'Learn in live sessions with practical guidance, accountability, and peer momentum.',
  },
  {
    icon: 'work',
    title: 'Internship and placement support',
    description: 'Build toward internships, role readiness, and placement-focused outcomes.',
  },
  {
    icon: 'credit_score',
    title: 'Accessible payment options',
    description: 'Use flexible EMI options to make the program easier to start.',
  },
  {
    icon: 'workspace_premium',
    title: 'Scholarship and certification perks',
    description: 'Apply for scholarships and unlock added certification support, including Meta exam benefits.',
  },
];

const snapshotBullets = [
  'Two structured tracks and five role-oriented outcomes',
  'Live-project learning with practical execution built in',
  'Support for students, freelancers, job seekers, and working professionals',
  'Scholarships, EMI, and certification support built in',
];

function IndustryShift() {
  return (
    <section id="program" className="section-shell mt-10 sm:mt-16">
      <div className="grid gap-6 lg:grid-cols-[0.88fr_1.12fr]">
        <Reveal variant="left" className="panel-light p-8 sm:p-10">
          <div className="section-kicker">Program Snapshot</div>
          <h2 className="mt-5 max-w-xl font-display text-3xl font-semibold leading-tight text-[#0b1630] sm:text-4xl">
            AI digital marketing is growing fast, and companies need execution-ready talent.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-8 text-[#52627c]">
            Brands, agencies, and startups are looking for marketers who can combine fundamentals, AI workflows, practical execution, and measurable results.
          </p>

          <div className="mt-8 rounded-[28px] bg-[#edf3fb] p-6">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#60708b]">What the program delivers</p>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[#21314e]">
              {snapshotBullets.map((item, index) => (
                <Reveal
                  key={item}
                  as="li"
                  delay={90 + index * 70}
                  variant="up"
                  className="interactive-card flex items-start gap-3 rounded-[20px] bg-white/60 px-4 py-3"
                >
                  <span className="material-symbols-outlined icon-hover mt-0.5 text-[#0b1630]">check_circle</span>
                  <span>{item}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {highlights.map((item, index) => (
            <Reveal key={item.title} delay={70 + index * 60} variant="up">
              <article className="panel-light interactive-card h-full p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0b1630] text-white shadow-[0_18px_35px_rgba(11,22,48,0.18)]">
                  <span className="material-symbols-outlined icon-hover">{item.icon}</span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold text-[#0b1630]">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#60708b]">{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default IndustryShift;
