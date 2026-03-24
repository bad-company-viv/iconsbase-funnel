import heroDashboard from '../assets/hero-dashboard.png';
import specialistImg from '../assets/specialist.png';
import Reveal from './Reveal';

const metrics = [
  { value: '73+', label: 'course modules' },
  { value: '25+', label: 'certifications' },
  { value: '18+', label: 'years of mentor experience' },
  { value: '100%', label: 'placement-led support' },
];

const promiseChips = ['Gen AI modules', 'Live projects', 'Scholarships', 'EMI options'];

const heroSignals = [
  {
    icon: 'co_present',
    title: 'Live cohorts',
    detail: 'Learn with mentor-led sessions and accountable guidance.',
  },
  {
    icon: 'workspace_premium',
    title: 'Certification-led',
    detail: 'Structured modules designed around career-ready proof.',
  },
  {
    icon: 'trending_up',
    title: 'Career movement',
    detail: 'Built to connect learning with internships and placements.',
  },
];

const quickCards = [
  { label: 'Program shape', value: '2 tracks' },
  { label: 'Role outcomes', value: '5 lanes' },
  { label: 'Payment flexibility', value: 'EMI ready' },
];

function Hero() {
  return (
    <section id="hero" className="section-shell">
      <div className="panel-dark relative overflow-hidden px-5 py-6 sm:px-8 sm:py-8 lg:px-12 lg:py-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(246,182,60,0.22),_transparent_30%),radial-gradient(circle_at_center_right,_rgba(48,83,170,0.26),_transparent_30%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),transparent_26%,rgba(255,255,255,0.02)_100%)]" />

        <div className="relative z-10 lg:flex lg:min-h-[calc(100svh-6.5rem)] lg:flex-col lg:justify-center">
          <div className="grid gap-8 xl:grid-cols-[minmax(0,1.05fr)_minmax(420px,0.95fr)] xl:items-center">
            <Reveal variant="left" className="max-w-2xl">
            <div className="section-kicker border-white/10 bg-white/5 text-white/72">
              IconsBase · The AI Institute
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <div className="gold-badge glow-accent">AI-first digital marketing cohorts</div>
              <div className="chip-dark">Google-aligned credibility</div>
            </div>

            <h1 className="mt-6 max-w-[13ch] font-display text-[clamp(2.9rem,8vw,5.4rem)] font-semibold leading-[0.94] tracking-[-0.04em] text-white">
              AI-led digital marketing training with live cohorts, mentor feedback, and a direct path to real career movement.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-white/72 sm:text-lg">
              Learn through structured modules, live sessions, certifications, scholarships, and job-focused support built
              for students, freelancers, founders, and professionals who want practical, market-ready skills.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              {promiseChips.map((chip, index) => (
                <Reveal key={chip} delay={index * 70} variant="up" className="chip-dark interactive-card">
                  {chip}
                </Reveal>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#apply" className="cta-primary w-full sm:w-auto">
                Apply for Next Batch
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </a>
              <a href="#curriculum" className="cta-secondary w-full border-white/12 bg-white/5 text-white hover:border-white/20 hover:bg-white/10 sm:w-auto">
                View Career Paths
              </a>
            </div>

            </Reveal>

            <Reveal variant="right" delay={120} className="space-y-4">
              <div className="interactive-card overflow-hidden rounded-[30px] border border-white/10 bg-[#08101d] p-3 shadow-[0_40px_100px_rgba(3,10,24,0.5)]">
                <div className="interactive-media relative overflow-hidden rounded-[24px] border border-white/10">
                  <img
                    src={heroDashboard}
                    alt="IconsBase digital dashboard"
                    className="h-[300px] w-full object-cover object-center sm:h-[360px] lg:h-[460px]"
                  />

                  <div className="absolute left-4 top-4 rounded-full border border-white/12 bg-[#0c162a]/82 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#9db0cb] backdrop-blur-sm">
                    Program preview
                  </div>

                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07101f] via-[#07101f]/82 to-transparent p-4 sm:p-6">
                    <div className="grid gap-3 sm:grid-cols-[1.05fr_0.95fr] sm:items-end">
                      <div className="rounded-[22px] border border-white/10 bg-white/6 px-4 py-4 backdrop-blur-sm">
                        <div className="flex items-center gap-3">
                          <img src={specialistImg} alt="Mentor-led support" className="h-12 w-12 rounded-2xl object-cover" />
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9db0cb]">Mentor-led</p>
                            <p className="mt-1 font-display text-2xl font-semibold text-white">18+ years</p>
                          </div>
                        </div>
                        <p className="mt-3 text-sm leading-6 text-white/66">
                          Cohort support, project feedback, and career guidance help learners build confidence through guided execution.
                        </p>
                      </div>

                      <div className="rounded-[22px] border border-white/10 bg-white/6 px-4 py-4 backdrop-blur-sm">
                        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9db0cb]">Program snapshot</p>
                        <p className="mt-3 font-display text-xl font-semibold text-white">One path, multiple outcomes.</p>
                        <p className="mt-2 text-sm leading-6 text-white/66">
                          Scholarships, role-based tracks, and practical learning in one clear system.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {quickCards.map((item, index) => (
                  <Reveal key={item.label} delay={220 + index * 80} variant="up">
                    <div className="interactive-card rounded-[24px] border border-white/10 bg-white/5 p-4 text-white/78">
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8ca0be]">{item.label}</p>
                      <p className="mt-2 font-display text-2xl text-white">{item.value}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        <div className="relative z-10 mt-6 grid gap-4 sm:grid-cols-3">
          {heroSignals.map((item, index) => (
            <Reveal key={item.title} delay={140 + index * 80} variant="up">
              <article className="interactive-card rounded-[24px] border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/8 text-white">
                  <span className="material-symbols-outlined icon-hover text-[22px]">{item.icon}</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/62">{item.detail}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="relative z-10 mt-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
          {metrics.map((metric, index) => (
            <Reveal key={metric.label} delay={260 + index * 70} variant="up">
              <div className="interactive-card rounded-[24px] border border-white/10 bg-white/5 p-4 sm:p-5 backdrop-blur-sm">
                <div className="font-display text-2xl font-semibold text-white sm:text-3xl">{metric.value}</div>
                <p className="mt-2 text-sm leading-6 text-white/62">{metric.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
