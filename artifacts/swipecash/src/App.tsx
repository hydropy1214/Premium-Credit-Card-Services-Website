import { useEffect, useState, type ComponentType, type ReactNode } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  ArrowDownRight,
  ArrowRight,
  BadgeCheck,
  Banknote,
  BarChart3,
  Check,
  ChevronDown,
  CircleHelp,
  Clock3,
  CreditCard,
  FileCheck2,
  Headphones,
  IndianRupee,
  Landmark,
  LockKeyhole,
  Menu,
  MessageCircle,
  Network,
  Phone,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';

type Icon = ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;

const CONTACT_PHONE = '+18633283969';
const CONTACT_PHONE_DISPLAY = '+1 (863) 328-3969';
const WHATSAPP_NUMBER = '14753459768';
const WHATSAPP_DISPLAY = '+1 (475) 345-9768';
const CONTACT_EMAIL = 'infinitydigitalconnect@gmail.com';

const services: { title: string; description: string; icon: Icon; tag: string; color: string }[] = [
  { title: 'Credit card to bank transfer', description: 'Move from available card limit to your bank account with a clear quote first — just 1.45%.', icon: CreditCard, tag: 'Just 1.45%', color: 'sun' },
  { title: 'Personal loan', description: 'Explore practical personal-loan options with guidance from application to approval.', icon: Banknote, tag: 'Flexible options', color: 'teal' },
  { title: 'Home & mortgage loan', description: 'Get help comparing home finance and mortgage options for your next move.', icon: Landmark, tag: 'Plan ahead', color: 'coral' },
  { title: 'Business loan', description: 'Find funding options designed to help your business manage its next stage.', icon: BarChart3, tag: 'Business support', color: 'blue' },
  { title: 'Car & vehicle loan', description: 'Explore vehicle finance options with a simpler, more human application journey.', icon: Network, tag: 'Move forward', color: 'lavender' },
  { title: 'Education loan', description: 'Understand education funding options for the course and future you are planning.', icon: FileCheck2, tag: 'Invest in growth', color: 'mint' },
];

const faqs = [
  { question: 'How does the quote work?', answer: 'Tell us the service and amount you are considering. We share the applicable fee and the amount you can expect before you decide. There are no surprise add-ons after you accept the quote.' },
  { question: 'How quickly will someone get back to me?', answer: 'During support hours, a team member usually responds within a few minutes. Requests outside those hours are picked up the next morning. Timing can vary by service and verification needs.' },
  { question: 'Which locations do you support?', answer: 'Infinity Digital Connect supports customers across India, with focused service coverage in Andhra Pradesh and Telangana. Share your city in the request and we will confirm availability.' },
  { question: 'Is my information kept confidential?', answer: 'We only ask for the details needed to understand your request. Never share your card PIN, CVV, OTP or full card number with anyone. Our team will never ask for them.' },
  { question: 'Do I have to accept a quote?', answer: 'No. A quote is simply a clear starting point. You can ask questions, compare your options and walk away if it does not work for you.' },
];

const quoteSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name'),
  phone: z.string().trim().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number'),
  service: z.string().min(1, 'Choose a service'),
  amount: z.string().min(1, 'Select an amount'),
  city: z.string().trim().min(2, 'Please enter your city'),
});

type QuoteData = z.infer<typeof quoteSchema>;

function useReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

function BrandMark() {
  return (
    <a href="#top" className="flex items-center gap-2.5" data-testid="link-brand">
      <span className="relative grid h-10 w-10 place-items-center rounded-[13px] bg-accent text-primary shadow-[4px_4px_0_hsl(var(--primary))]">
        <span className="font-mono-brand text-[17px] font-medium tracking-[-0.12em]">∞IDC</span>
        <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-background bg-[#ef735b]" />
      </span>
      <span className="leading-none">
        <span className="block text-[16px] font-extrabold tracking-[-0.05em] text-primary">Infinity <span className="text-[#079c93]">Digital</span></span>
        <span className="mt-1 block font-mono-brand text-[8px] uppercase tracking-[.13em] text-muted-foreground">connect · clear choices</span>
      </span>
    </a>
  );
}

function PrimaryButton({ children, href, onClick, testId, type = 'button' }: { children: ReactNode; href?: string; onClick?: () => void; testId: string; type?: 'button' | 'submit' }) {
  const className = 'group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-5 text-[13px] font-extrabold text-primary shadow-[0_8px_20px_rgba(222,158,35,.18)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#f5b744] active:translate-y-0';
  if (href) return <a href={href} className={className} data-testid={testId}>{children}<ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" /></a>;
  return <button type={type} onClick={onClick} className={className} data-testid={testId}>{children}<ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" /></button>;
}

function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<QuoteData>({
    resolver: zodResolver(quoteSchema),
    defaultValues: { name: '', phone: '', service: '', amount: '', city: '' },
  });

  const submitQuote = () => {
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex min-h-[510px] flex-col justify-between rounded-[26px] bg-[#f8f1df] p-7 text-primary sm:p-8" data-testid="status-quote-success">
        <div>
          <div className="mb-7 grid h-14 w-14 place-items-center rounded-2xl bg-[#079c93] text-[#f8f1df]"><Check size={28} strokeWidth={3} /></div>
          <p className="font-mono-brand text-[11px] uppercase tracking-[.18em] text-[#079c93]">Request received</p>
          <h3 className="mt-3 max-w-[320px] text-3xl font-extrabold leading-[1.03] tracking-[-.05em]">A clear answer is on its way.</h3>
          <p className="mt-4 max-w-[330px] text-sm leading-6 text-[#49606b]">One of our support specialists will call you during support hours. Keep your phone nearby.</p>
        </div>
        <div className="border-t border-[#d9cfba] pt-5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono-brand uppercase tracking-[.12em] text-[#71838a]">Request reference</span>
            <span className="font-mono-brand font-medium text-primary" data-testid="text-quote-reference">SC-2408</span>
          </div>
          <button type="button" onClick={() => { setSubmitted(false); reset(); }} className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-full border border-[#b9c2bc] text-sm font-bold text-primary transition hover:border-primary hover:bg-[#efe6d2]" data-testid="button-new-quote">Start another request</button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(submitQuote)} className="rounded-[26px] bg-[#f8f1df] p-6 text-primary shadow-[0_20px_70px_rgba(4,38,53,.18)] sm:p-8" noValidate data-testid="form-quote">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <p className="font-mono-brand text-[10px] uppercase tracking-[.2em] text-[#079c93]">Start here</p>
          <h2 className="mt-2 text-[27px] font-extrabold leading-none tracking-[-.05em]">Get a clear quote.</h2>
        </div>
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#e5ddca] text-[#079c93]"><IndianRupee size={19} /></span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[.1em] text-[#49606b]">Your name</span>
          <input {...register('name')} placeholder="e.g. Ananya Reddy" className="form-input" data-testid="input-quote-name" />
          {errors.name && <span className="form-error" data-testid="error-quote-name">{errors.name.message}</span>}
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[.1em] text-[#49606b]">Mobile number</span>
          <input {...register('phone')} type="tel" inputMode="numeric" placeholder="10-digit number" className="form-input" data-testid="input-quote-phone" />
          {errors.phone && <span className="form-error" data-testid="error-quote-phone">{errors.phone.message}</span>}
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[.1em] text-[#49606b]">City</span>
          <input {...register('city')} placeholder="e.g. Hyderabad" className="form-input" data-testid="input-quote-city" />
          {errors.city && <span className="form-error" data-testid="error-quote-city">{errors.city.message}</span>}
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[.1em] text-[#49606b]">I need help with</span>
          <select {...register('service')} className="form-input appearance-none" data-testid="select-quote-service" defaultValue="">
            <option value="" disabled>Choose a service</option>
            {services.map((service) => <option key={service.title} value={service.title}>{service.title}</option>)}
          </select>
          {errors.service && <span className="form-error" data-testid="error-quote-service">{errors.service.message}</span>}
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[.1em] text-[#49606b]">Approx. amount</span>
          <select {...register('amount')} className="form-input appearance-none" data-testid="select-quote-amount" defaultValue="">
            <option value="" disabled>Select an amount</option>
            <option value="Under ₹25,000">Under ₹25,000</option>
            <option value="₹25,000 – ₹75,000">₹25,000 – ₹75,000</option>
            <option value="₹75,000 – ₹1.5 lakh">₹75,000 – ₹1.5 lakh</option>
            <option value="Above ₹1.5 lakh">Above ₹1.5 lakh</option>
          </select>
          {errors.amount && <span className="form-error" data-testid="error-quote-amount">{errors.amount.message}</span>}
        </label>
      </div>
      <button type="submit" disabled={isSubmitting} className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-sm font-extrabold text-[#f8f1df] transition hover:bg-[#0a4b64] disabled:cursor-wait disabled:opacity-70" data-testid="button-submit-quote">
        {isSubmitting ? 'Preparing your request…' : 'Request my quote'} <ArrowRight size={17} />
      </button>
      <p className="mt-4 flex items-start gap-2 text-[11px] leading-4 text-[#71838a]"><LockKeyhole size={13} className="mt-0.5 shrink-0 text-[#079c93]" />Your details stay between you and our support team. Never share your OTP or card PIN.</p>
    </form>
  );
}

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  useReveal();

  useEffect(() => {
    document.title = 'Infinity Digital Connect — Credit card transfer at 1.45%';
    const description = 'Infinity Digital Connect helps customers across India explore credit-card-to-bank transfers at 1.45% alongside personal, home, business, mortgage, car and education loan options.';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', description);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <main id="top" className="site-noise overflow-hidden bg-background">
      <div className="bg-primary text-[10px] text-[#b7d5d2]">
        <div className="section-shell flex min-h-8 items-center justify-between gap-4 font-mono-brand tracking-[.04em]">
          <span className="hidden sm:block">Serving AP + Telangana · Support across India</span>
          <span className="sm:hidden">AP + Telangana · India</span>
          <span className="flex items-center gap-2 text-[#f5c75d]"><Clock3 size={12} /> Mon–Sat, 9am–8pm</span>
        </div>
      </div>

      <header className="relative z-40 border-b border-[#d9e0db] bg-background/95 backdrop-blur-md">
        <div className="section-shell flex h-[76px] items-center justify-between">
          <BrandMark />
          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
            <a href="#services" className="nav-link" data-testid="link-nav-services">Services</a>
            <a href="#how-it-works" className="nav-link" data-testid="link-nav-process">How it works</a>
            <a href="#trust" className="nav-link" data-testid="link-nav-trust">Why Infinity</a>
            <a href="#faq" className="nav-link" data-testid="link-nav-faq">FAQ</a>
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            <a href={`tel:${CONTACT_PHONE}`} className="hidden items-center gap-2 text-xs font-bold text-primary lg:flex" data-testid="link-call-header"><Phone size={15} className="text-[#079c93]" /> {CONTACT_PHONE_DISPLAY}</a>
            <PrimaryButton href="#quote" testId="link-header-quote">Get a quote</PrimaryButton>
          </div>
          <button type="button" onClick={() => setMobileOpen(!mobileOpen)} className="grid h-11 w-11 place-items-center rounded-xl border border-[#ccd8d4] text-primary md:hidden" aria-label={mobileOpen ? 'Close menu' : 'Open menu'} data-testid="button-mobile-menu">
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
        {mobileOpen && (
          <nav className="section-shell border-t border-[#d9e0db] py-4 md:hidden" aria-label="Mobile navigation">
            <div className="grid gap-1">
              {[['Services', '#services'], ['How it works', '#how-it-works'], ['Why Infinity', '#trust'], ['FAQ', '#faq']].map(([label, href]) => (
                <a key={href} href={href} onClick={closeMobile} className="flex min-h-12 items-center justify-between rounded-xl px-3 text-sm font-bold text-primary hover:bg-[#e7efea]" data-testid={`link-mobile-${label.toLowerCase().replaceAll(' ', '-')}`}>{label}<ArrowRight size={16} className="text-[#079c93]" /></a>
              ))}
              <a href="#quote" onClick={closeMobile} className="mt-2 flex min-h-12 items-center justify-center rounded-full bg-accent text-sm font-extrabold text-primary" data-testid="link-mobile-quote">Get a clear quote</a>
            </div>
          </nav>
        )}
      </header>

      <section className="relative bg-primary pb-16 pt-12 text-[#f8f1df] sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20">
        <div className="absolute right-[-140px] top-[-100px] h-[480px] w-[480px] rounded-full border border-[#2f6872]/50" />
        <div className="absolute right-[-65px] top-[-25px] h-[330px] w-[330px] rounded-full border border-[#2f6872]/40" />
        <div className="section-shell relative grid items-center gap-12 lg:grid-cols-[1fr_450px] lg:gap-20">
          <div className="reveal">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#3f7280] bg-[#12465a] px-3 py-2 font-mono-brand text-[10px] uppercase tracking-[.16em] text-[#f4c454]"><Sparkles size={13} /> A better way to ask for help</div>
            <h1 className="max-w-[650px] text-[clamp(3.1rem,7vw,6.2rem)] font-extrabold leading-[.94] tracking-[-.075em]">Money moves,<br /><span className="text-[#f4c454]">made clear.</span></h1>
            <p className="mt-7 max-w-[560px] text-[17px] leading-7 text-[#bad2d0] sm:text-[19px]">Credit card to bank transfer at <strong className="text-[#f4c454]">just 1.45%</strong>, plus human guidance for personal, home, business, mortgage, car and education loans.</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <PrimaryButton href="#quote" testId="link-hero-quote">See your options</PrimaryButton>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Infinity%20Digital%20Connect%2C%20I%20would%20like%20a%20quote.`} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#4e7d86] px-5 text-[13px] font-bold text-[#f8f1df] transition hover:border-[#f4c454] hover:text-[#f4c454]" data-testid="link-hero-whatsapp"><MessageCircle size={17} /> WhatsApp a specialist</a>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-[11px] font-semibold text-[#b7d5d2]">
              <span className="flex items-center gap-2"><BadgeCheck size={15} className="text-[#55c5ad]" /> Clear fees upfront</span>
              <span className="flex items-center gap-2"><Headphones size={15} className="text-[#55c5ad]" /> Human support</span>
              <span className="flex items-center gap-2"><LockKeyhole size={15} className="text-[#55c5ad]" /> Confidential by default</span>
            </div>
          </div>
          <div id="quote" className="reveal reveal-delay-2 scroll-mt-28">
            <QuoteForm />
          </div>
        </div>
        <div className="section-shell mt-16 border-t border-[#2d6170] pt-5 sm:mt-20">
          <div className="flex flex-wrap items-center justify-between gap-4 text-[10px] uppercase tracking-[.17em] text-[#77a4a5]">
            <span>Simple first step</span><span className="hidden h-px flex-1 bg-[#2d6170] sm:block" /><span>Made for real-life moments</span><span className="hidden h-px flex-1 bg-[#2d6170] sm:block" /><span>AP · TS · IN</span>
          </div>
        </div>
      </section>

      <section className="border-b border-[#d7e0dc] bg-[#e8f0eb]">
        <div className="section-shell grid grid-cols-2 divide-x divide-[#cbd9d2] sm:grid-cols-4">
          {[
            ['Transparent', 'quotes before you decide'],
            ['Quick', 'first response in support hours'],
            ['Human', 'a team that answers clearly'],
            ['Local', 'built around AP + Telangana'],
          ].map(([title, copy], index) => (
            <div className={`reveal reveal-delay-${index % 3} px-3 py-6 first:pl-0 sm:px-7 sm:py-7 ${index === 3 ? 'pr-0' : ''}`} key={title} data-testid={`text-promise-${index}`}>
              <p className="font-mono-brand text-[11px] uppercase tracking-[.15em] text-[#087e79]">{title}</p>
              <p className="mt-2 max-w-[150px] text-xs leading-5 text-[#536c6d]">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="scroll-mt-20 bg-background py-20 sm:py-28">
        <div className="section-shell">
          <div className="reveal flex flex-col justify-between gap-7 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">What can we help with?</p>
              <h2 className="mt-4 max-w-[650px] text-[clamp(2.5rem,5vw,4.4rem)] font-extrabold leading-[.98] tracking-[-.065em] text-primary">One place for the<br /><span className="text-[#079c93]">next practical step.</span></h2>
            </div>
            <p className="max-w-[285px] text-sm leading-6 text-muted-foreground">Start with one question. We will point you toward the service that makes sense, even if that means saying “not today.”</p>
          </div>
          <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const ServiceIcon = service.icon;
              return (
                <article key={service.title} className={`service-card service-${service.color} reveal reveal-delay-${index % 3}`} data-testid={`card-service-${index}`}>
                  <div className="flex items-start justify-between gap-3">
                    <span className="icon-tile"><ServiceIcon size={22} /></span>
                    <span className="service-tag">{service.tag}</span>
                  </div>
                  <h3 className="mt-9 text-xl font-extrabold tracking-[-.04em] text-primary">{service.title}</h3>
                  <p className="mt-3 max-w-[270px] text-sm leading-6 text-muted-foreground">{service.description}</p>
                  <a href="#quote" className="mt-7 inline-flex items-center gap-2 text-xs font-extrabold text-primary transition hover:gap-3" data-testid={`link-service-quote-${index}`}>Ask about this <ArrowDownRight size={15} className="text-[#079c93]" /></a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="trust" className="scroll-mt-20 bg-[#d9eee9] py-20 sm:py-28">
        <div className="section-shell grid items-center gap-14 lg:grid-cols-[.9fr_1.1fr]">
          <div className="reveal">
            <p className="eyebrow text-[#087e79]">Why people choose Infinity</p>
            <h2 className="mt-4 max-w-[500px] text-[clamp(2.6rem,5vw,4.6rem)] font-extrabold leading-[.95] tracking-[-.07em] text-primary">Trust is a<br /><span className="text-[#087e79]">feeling of control.</span></h2>
            <p className="mt-6 max-w-[460px] text-[15px] leading-7 text-[#4e696d]">Financial decisions can make everything feel rushed. Infinity Digital Connect slows the important part down: what you are paying, what happens next and who you can reach.</p>
            <a href="#faq" className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-primary underline decoration-[#f0b63d] decoration-2 underline-offset-4" data-testid="link-trust-faq">Read the questions people ask <ArrowRight size={16} /></a>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="trust-card reveal reveal-delay-1 sm:translate-y-8"><LockKeyhole size={23} className="text-[#087e79]" /><h3>Privacy without drama</h3><p>We ask for only what helps us understand your request. Never share sensitive card credentials.</p></div>
            <div className="trust-card reveal reveal-delay-2"><ReceiptText size={23} className="text-[#e28f29]" /><h3>Numbers you can read</h3><p>Quotes are explained in plain language, with fees visible before you choose a path.</p></div>
            <div className="trust-card reveal reveal-delay-2"><Headphones size={23} className="text-[#087e79]" /><h3>Someone picks up</h3><p>Get a human response, not a maze of forms, when your question needs context.</p></div>
            <div className="trust-card reveal reveal-delay-3 sm:translate-y-8"><CircleHelp size={23} className="text-[#e28f29]" /><h3>No pressure to proceed</h3><p>Asking for a quote does not lock you into a service or a decision.</p></div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-20 bg-primary py-20 text-[#f8f1df] sm:py-28">
        <div className="section-shell">
          <div className="reveal max-w-[700px]">
            <p className="eyebrow text-[#7dd0c0]">No confusing runaround</p>
            <h2 className="mt-4 text-[clamp(2.6rem,5vw,4.6rem)] font-extrabold leading-[.95] tracking-[-.07em]">Three steps.<br /><span className="text-[#f4c454]">One clear conversation.</span></h2>
          </div>
          <div className="relative mt-14 grid gap-0 md:grid-cols-3">
            <div className="absolute left-[13%] right-[13%] top-[29px] hidden h-px bg-[#316775] md:block" />
            {[
              { number: '01', title: 'Tell us the situation', copy: 'Share the service, city and a rough amount. No long application to get started.', icon: MessageCircle },
              { number: '02', title: 'See the quote', copy: 'We explain the fee, expected handling and any important conditions before you decide.', icon: FileCheck2 },
              { number: '03', title: 'Choose your next move', copy: 'Proceed with confidence, ask another question or leave it there. It is your call.', icon: Network },
            ].map((step, index) => {
              const StepIcon = step.icon;
              return <div className={`reveal reveal-delay-${index + 1} relative border-t border-[#316775] py-8 md:border-0 md:px-7 md:py-0 ${index === 0 ? 'md:pl-0' : ''} ${index === 2 ? 'md:pr-0' : ''}`} key={step.number}>
                <div className="relative z-10 grid h-[58px] w-[58px] place-items-center rounded-2xl border border-[#5d9091] bg-primary text-[#f4c454]"><StepIcon size={22} /><span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-[#f4c454] font-mono-brand text-[9px] font-medium text-primary">{step.number}</span></div>
                <h3 className="mt-7 text-xl font-extrabold tracking-[-.04em]">{step.title}</h3>
                <p className="mt-3 max-w-[280px] text-sm leading-6 text-[#b5d0cd]">{step.copy}</p>
              </div>;
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#f1e9d8] py-20 sm:py-28">
        <div className="section-shell">
          <div className="reveal flex items-end justify-between gap-5">
            <div><p className="eyebrow text-[#c27c2f]">A few kind words</p><h2 className="mt-4 text-[clamp(2.5rem,5vw,4.3rem)] font-extrabold leading-[.96] tracking-[-.065em] text-primary">People prefer<br /><span className="text-[#c27c2f]">being kept in the loop.</span></h2></div>
            <span className="hidden font-mono-brand text-[10px] uppercase tracking-[.17em] text-[#8b8878] sm:block">01 / 03</span>
          </div>
          <div className="mt-12 grid gap-3 lg:grid-cols-[1.2fr_.8fr_.8fr]">
            <blockquote className="testimonial testimonial-feature reveal reveal-delay-1">
              <div className="flex gap-1 text-[#df9b2e]"><span>★★★★★</span></div>
              <p className="mt-7 max-w-[590px] text-[clamp(1.45rem,3vw,2.35rem)] font-bold leading-[1.14] tracking-[-.04em] text-primary">“I knew the fee before I said yes. That one thing made the whole conversation feel different.”</p>
              <footer className="mt-10 flex items-center gap-3"><span className="avatar">SR</span><span><strong className="block text-sm text-primary">S. Raghav</strong><span className="text-xs text-[#697775]">Hyderabad · customer</span></span></footer>
            </blockquote>
            <blockquote className="testimonial reveal reveal-delay-2"><span className="quote-mark">“</span><p className="relative mt-5 text-lg font-bold leading-6 tracking-[-.03em] text-primary">No pressure, no strange promises. Just a person who answered my questions.</p><footer className="mt-8 text-xs font-bold text-[#697775]">M. Kavya · Vijayawada</footer></blockquote>
            <blockquote className="testimonial reveal reveal-delay-3"><span className="quote-mark text-[#087e79]">“</span><p className="relative mt-5 text-lg font-bold leading-6 tracking-[-.03em] text-primary">The quote was easy to understand and the follow-up was exactly when they said.</p><footer className="mt-8 text-xs font-bold text-[#697775]">N. Imran · Warangal</footer></blockquote>
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-20 bg-background py-20 sm:py-28">
        <div className="section-shell grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
          <div className="reveal"><p className="eyebrow">The small print, made human</p><h2 className="mt-4 max-w-[420px] text-[clamp(2.5rem,5vw,4.3rem)] font-extrabold leading-[.96] tracking-[-.065em] text-primary">Good questions<br /><span className="text-[#079c93]">deserve real answers.</span></h2><p className="mt-6 max-w-[340px] text-sm leading-6 text-muted-foreground">Still unsure? That is exactly what our support team is for.</p><a href={`tel:${CONTACT_PHONE}`} className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-primary" data-testid="link-faq-call"><Phone size={16} className="text-[#079c93]" /> Talk to a specialist</a></div>
          <div className="reveal reveal-delay-1 divide-y divide-[#d5dfda] border-y border-[#d5dfda]">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return <div key={faq.question}>
                <button type="button" onClick={() => setOpenFaq(isOpen ? -1 : index)} className="flex min-h-[76px] w-full items-center justify-between gap-6 text-left text-[15px] font-bold text-primary" aria-expanded={isOpen} data-testid={`button-faq-${index}`}>
                  <span>{faq.question}</span><span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#cbd9d2] text-[#079c93] transition-transform duration-300 ${isOpen ? 'rotate-180 bg-[#d9eee9]' : ''}`}><ChevronDown size={17} /></span>
                </button>
                <div className={`grid transition-[grid-template-rows,opacity] duration-300 ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}><div className="overflow-hidden"><p className="max-w-[680px] pb-6 pr-12 text-sm leading-6 text-muted-foreground">{faq.answer}</p></div></div>
              </div>;
            })}
          </div>
        </div>
      </section>

      <section className="px-4 pb-4 sm:px-6 sm:pb-6">
        <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[30px] bg-[#079c93] px-6 py-16 text-primary sm:px-12 sm:py-20 lg:px-20">
          <div className="absolute -right-16 -top-24 h-80 w-80 rounded-full border-[48px] border-[#38b9a7]/60" />
          <div className="relative flex flex-col items-start justify-between gap-9 md:flex-row md:items-end">
            <div className="reveal"><p className="font-mono-brand text-[10px] uppercase tracking-[.2em] text-[#bde4d8]">Start with one honest question</p><h2 className="mt-4 max-w-[650px] text-[clamp(2.8rem,6vw,5.5rem)] font-extrabold leading-[.92] tracking-[-.075em]">When you need<br /><span className="text-[#f4c454]">a clear next step.</span></h2></div>
            <div className="reveal reveal-delay-2 shrink-0"><PrimaryButton href="#quote" testId="link-bottom-quote">Request a quote</PrimaryButton><p className="mt-3 text-center text-[11px] font-semibold text-[#c5e7db]">No commitment to proceed</p></div>
          </div>
        </div>
      </section>

      <footer className="bg-background pb-8 pt-14">
        <div className="section-shell">
          <div className="grid gap-10 border-b border-[#d5dfda] pb-12 md:grid-cols-[1.2fr_.8fr_.8fr]">
            <div><BrandMark /><p className="mt-5 max-w-[300px] text-sm leading-6 text-muted-foreground">Infinity Digital Connect — credit card transfer and loan guidance with clear choices.</p></div>
            <div><p className="footer-label">Explore</p><div className="mt-4 grid gap-3 text-sm font-semibold text-primary"><a href="#services" data-testid="link-footer-services">Services</a><a href="#how-it-works" data-testid="link-footer-process">How it works</a><a href="#trust" data-testid="link-footer-trust">Why Infinity</a><a href="#faq" data-testid="link-footer-faq">FAQ</a></div></div>
            <div><p className="footer-label">Reach us</p><div className="mt-4 grid gap-3 text-sm font-semibold text-primary"><a href={`tel:${CONTACT_PHONE}`} className="flex items-center gap-2" data-testid="link-footer-phone"><Phone size={15} className="text-[#079c93]" /> {CONTACT_PHONE_DISPLAY}</a><a href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Infinity%20Digital%20Connect%2C%20I%20would%20like%20a%20quote.`} target="_blank" rel="noreferrer" className="flex items-center gap-2" data-testid="link-footer-whatsapp"><MessageCircle size={15} className="text-[#079c93]" /> WhatsApp · {WHATSAPP_DISPLAY}</a><a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-2 break-all" data-testid="link-footer-email"><span className="text-[#079c93]">@</span> {CONTACT_EMAIL}</a><span className="flex items-center gap-2 text-muted-foreground"><Clock3 size={15} /> Mon–Sat · 9am–8pm</span></div></div>
          </div>
          <div className="flex flex-col justify-between gap-4 pt-7 text-[11px] text-muted-foreground sm:flex-row"><span>© 2026 Infinity Digital Connect. Built for clearer conversations.</span><span>Never share your OTP, CVV or card PIN.</span></div>
        </div>
       </footer>
       <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Infinity%20Digital%20Connect%2C%20I%20would%20like%20a%20quote.`} target="_blank" rel="noreferrer" aria-label="Chat with Infinity Digital Connect on WhatsApp" className="fixed bottom-5 right-5 z-50 flex min-h-14 items-center gap-2 rounded-full bg-[#25D366] px-4 text-sm font-extrabold text-[#062f24] shadow-[0_12px_30px_rgba(0,0,0,.22)] transition hover:-translate-y-1 hover:bg-[#42e57b] sm:bottom-7 sm:right-7" data-testid="button-floating-whatsapp"><MessageCircle size={22} strokeWidth={2.5} /><span className="hidden sm:inline">WhatsApp us</span></a>
    </main>
  );
}

export default App;