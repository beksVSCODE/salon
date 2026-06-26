import { useEffect, useMemo, useRef, useState } from "react";
import {
  Award,
  Sparkles,
  HeartHandshake,
  MapPin,
  Phone,
  Clock,
  Instagram,
  Send,
  Leaf,
  ShieldCheck,
  Gem,
  CheckCircle2,
} from "lucide-react";
import { AIAvatarAssistant } from "./AIAvatarAssistant";

type Service = {
  id: string;
  category: string;
  name: string;
  description: string;
  price: number;
};

const SERVICES: Service[] = [
  { id: "man-classic", category: "Маникюр", name: "Маникюр классический", description: "Аппаратная обработка, уход за кутикулой, покрытие.", price: 2500 },
  { id: "ped-spa", category: "Педикюр", name: "СПА-педикюр", description: "Глубокий уход, питательные маски, покрытие гель-лак.", price: 3800 },
  { id: "color-full", category: "Окрашивание волос", name: "Окрашивание premium", description: "Сложное окрашивание, тонирование, уход.", price: 7500 },
  { id: "cut-women", category: "Стрижки", name: "Женская стрижка", description: "Авторская стрижка с учётом формы лица.", price: 3200 },
  { id: "style-evening", category: "Укладки", name: "Вечерняя укладка", description: "Идеальная укладка для особого случая.", price: 2800 },
  { id: "cosm-facial", category: "Косметологические услуги", name: "Глубокая чистка лица", description: "Профессиональная чистка и уход за кожей.", price: 5400 },
];

const MASTERS = [
  { name: "Евгения Дубчак", role: "Стилист по волосам", exp: "Стилист по волосам с опытом создания современных и индивидуальных образов", img: "/master/first.png" },
  { name: "Елена Лукьянова", role: "Стилист по волосам", exp: "оздаю образы, в которых красота встречается с индивидуальностью", img: "/master/second.png" },
  { name: "Женя", role: "Косметолог-эстетист", exp: "10 лет практики. Anti-age программы и уход за кожей.", img: "/master/third.png" },
  { name: "Михаэль Фаби", role: "Стилист по волосам", exp: "Современные техники окрашивания для естественного и роскошного результата.", img: "/master/four.jpg" },
  { name: "Рефат Ниметуллаев", role: "Стилист Колорист", exp: "Эксперт по окрашиванию и созданию идеального оттенка волос.", img: "/master/five.png" },
];

const VIDEOS = [
  { label: "Окрашивание волос", src: "/works/work1.mp4" },
  { label: "Дизайн прически", src: "/works/work2.mp4" },
  { label: "Вечерняя укладка", src: "/works/work3.mp4" },
  { label: "Уход за волосами", src: "/works/work4.mp4" },
];

const ADDRESSES = ["ул. Тверская, 12", "Кутузовский проспект, 24", "Невский проспект, 88"];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("reveal-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => {
      el.classList.add("reveal");
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);
}

export function SalonLanding() {
  useReveal();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <About />
      <Services />
      <Masters />
      <VideoGallery />
      <WhyUs />
      <Booking />
      <Contacts />
      <Footer />
      <AIAvatarAssistant />
    </div>
  );
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-2">
      <img src="/logo.jpg" alt="NGB.STUDIO" className="h-9 w-9 rounded-full object-cover" />
      <span className={`font-serif text-xl tracking-wide ${light ? "text-white" : "text-heading"}`}>
        NGB.STUDIO
      </span>
    </a>
  );
}

function Header() {
  const links = [
    { href: "#about", label: "О салоне" },
    { href: "#services", label: "Услуги" },
    { href: "#masters", label: "Мастера" },
    { href: "#booking", label: "Запись" },
    { href: "#contacts", label: "Контакты" },
  ];
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white  border-b border-border/60">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <Logo />
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-heading transition-colors">{l.label}</a>
          ))}
        </nav>
        <a
          href="#booking"
          className="hidden sm:inline-flex items-center rounded-full px-5 py-2 text-sm font-medium text-white transition-colors"
          style={{ backgroundColor: "#8CC6E8" }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#6FB7E9")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#8CC6E8")}
        >
          Записаться
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative h-screen min-h-[640px] w-full overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source
          src="/videos/first.mp4"
          type="video/mp4"
        />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">
        <div data-reveal className="mb-6 flex items-center gap-2 text-white/80">
          <img src="/logo.jpg" alt="NGB.STUDIO" className="h-14 w-14 rounded-full object-cover shadow-lg" />
        </div>
        <h1 data-reveal className="font-serif text-5xl md:text-7xl lg:text-8xl font-light text-white max-w-4xl leading-[1.05]">
          Искусство красоты в&nbsp;каждой детали
        </h1>
        <p data-reveal className="mt-6 max-w-xl text-base md:text-lg text-white/85 font-light">
          Премиальный салон, где современная эстетика встречается с безупречным сервисом и вниманием к каждому гостю.
        </p>
        <div data-reveal className="mt-10 flex flex-col sm:flex-row gap-3">
          <a
            href="#booking"
            className="inline-flex items-center justify-center rounded-full px-8 py-3.5 text-sm font-medium text-white transition-colors"
            style={{ backgroundColor: "#8CC6E8" }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#6FB7E9")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#8CC6E8")}
          >
            Записаться
          </a>
          <a
            href="#services"
            className="inline-flex items-center justify-center rounded-full px-8 py-3.5 text-sm font-medium text-white border border-white/40 hover:bg-white/10 transition-colors"
          >
            Посмотреть услуги
          </a>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 text-xs tracking-[0.3em] uppercase">
        Scroll
      </div>
    </section>
  );
}

function SectionTitle({ eyebrow, title, subtitle, light = false }: { eyebrow?: string; title: string; subtitle?: string; light?: boolean }) {
  return (
    <div data-reveal className="mx-auto max-w-2xl text-center mb-14">
      {eyebrow && (
        <div className={`text-xs tracking-[0.3em] uppercase mb-4 ${light ? "text-white/70" : "text-muted-foreground"}`}>
          {eyebrow}
        </div>
      )}
      <h2 className={`font-serif text-4xl md:text-5xl font-light ${light ? "text-white" : ""}`}>{title}</h2>
      {subtitle && (
        <p className={`mt-4 text-base ${light ? "text-white/80" : "text-muted-foreground"}`}>{subtitle}</p>
      )}
    </div>
  );
}

function About() {
  const advantages = [
    { icon: Award, title: "Опытные мастера", text: "Команда профессионалов с многолетним опытом." },
    { icon: Sparkles, title: "Качественные материалы", text: "Только проверенные премиальные бренды." },
    { icon: HeartHandshake, title: "Индивидуальный подход", text: "Услуги, подобранные именно для вас." },
    { icon: MapPin, title: "Удобное расположение", text: "Салоны в самом центре города." },
  ];
  return (
    <section id="about" className="py-28 px-6">
      <div className="mx-auto max-w-7xl grid md:grid-cols-2 gap-16 items-center">
        <div data-reveal className="relative">
          <img
            src="https://picsum.photos/seed/salon-interior/900/1100"
            alt="Интерьер салона"
            className="rounded-[2rem] w-full h-[560px] object-cover shadow-[0_30px_80px_-30px_rgba(47,62,78,0.25)]"
          />
          <div
            className="absolute -bottom-6 -right-6 hidden md:block rounded-2xl px-6 py-4 bg-white shadow-lg"
            style={{ border: "1px solid #E8DDD3" }}
          >
            <div className="font-serif text-3xl" style={{ color: "#2F3E4E" }}>12+</div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">лет на рынке</div>
          </div>
        </div>
        <div data-reveal>
          <div className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">О салоне</div>
          <h2 className="font-serif text-4xl md:text-5xl font-light leading-tight">
            Пространство, созданное для&nbsp;вашей красоты
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            NGB.STUDIO — это место, где забота о себе становится ритуалом. С 2013 года мы создаём атмосферу,
            в которой современная эстетика сочетается с безупречным сервисом. Каждая процедура — это
            продуманный опыт, разработанный нашей командой стилистов и косметологов.
          </p>
          <div className="mt-10 grid sm:grid-cols-2 gap-5">
            {advantages.map((a) => (
              <div key={a.title} className="flex gap-4">
                <div
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-xl"
                  style={{ backgroundColor: "#BFDFF2" }}
                >
                  <a.icon className="h-5 w-5" style={{ color: "#2F3E4E" }} />
                </div>
                <div className="min-w-0">
                  <div className="font-medium text-heading">{a.title}</div>
                  <div className="text-sm text-muted-foreground mt-1">{a.text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const onBook = (id: string) => {
    const sel = document.getElementById("booking-service") as HTMLSelectElement | null;
    if (sel) sel.value = id;
    sel?.dispatchEvent(new Event("change", { bubbles: true }));
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <section id="services" className="py-28 px-6" style={{ backgroundColor: "#FFFFFF" }}>
      <div className="mx-auto max-w-7xl">
        <SectionTitle eyebrow="Услуги" title="Прейскурант" subtitle="Полный спектр beauty-услуг от ведущих мастеров салона." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s) => (
            <article
              key={s.id}
              data-reveal
              className="group rounded-2xl p-8 bg-card border border-border/70 hover:border-transparent hover:shadow-[0_20px_60px_-20px_rgba(140,198,232,0.4)] transition-all duration-300"
            >
              <div className="text-xs tracking-[0.25em] uppercase mb-3" style={{ color: "#8CC6E8" }}>
                {s.category}
              </div>
              <h3 className="font-serif text-2xl mb-3">{s.name}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed min-h-[60px]">{s.description}</p>
              <div className="mt-6 flex items-center justify-between pt-6 border-t border-border/60">
                <div className="font-serif text-2xl" style={{ color: "#2F3E4E" }}>
                  {s.price.toLocaleString("ru-RU")} ₽
                </div>
                <button
                  onClick={() => onBook(s.id)}
                  className="inline-flex items-center rounded-full px-5 py-2 text-sm font-medium text-white transition-colors"
                  style={{ backgroundColor: "#8CC6E8" }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#6FB7E9")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#8CC6E8")}
                >
                  Записаться
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Masters() {
  return (
    <section id="masters" className="py-28 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionTitle eyebrow="Команда" title="Наши мастера" subtitle="Профессионалы, которым доверяют свою красоту." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {MASTERS.map((m) => (
            <article key={m.name} data-reveal className="group">
              <div className="relative overflow-hidden rounded-[1.5rem] mb-5 bg-[#2F3E4E]">
                <img
                  src={m.img}
                  alt={m.name}
                  className="h-[380px] w-full object-cover brightness-[0.92] contrast-[1.08] saturate-[0.85] sepia-[0.12] transition-all duration-700 group-hover:scale-105 group-hover:brightness-105 group-hover:contrast-100 group-hover:saturate-110 group-hover:sepia-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2F3E4E]/45 via-transparent to-white/10 opacity-80 transition-opacity duration-700 group-hover:opacity-40" />
                <div className="absolute inset-y-0 -left-1/2 w-1/2 skew-x-[-18deg] bg-white/20 blur-sm transition-transform duration-1000 group-hover:translate-x-[320%]" />
              </div>
              <div className="text-xs tracking-[0.25em] uppercase mb-2" style={{ color: "#8CC6E8" }}>
                {m.role}
              </div>
              <h3 className="font-serif text-2xl mb-2">{m.name}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{m.exp}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function VideoGallery() {
  return (
    <section className="py-28 px-6" style={{ backgroundColor: "#FFFFFF" }}>
      <div className="mx-auto max-w-7xl">
        <SectionTitle eyebrow="Галерея" title="Работы наших мастеров" subtitle="Видео-портфолио последних работ." />
        <div className="flex gap-5 overflow-x-auto pb-6 snap-x snap-mandatory -mx-6 px-6">
          {VIDEOS.map((v) => (
            <div
              key={v.src}
              data-reveal
              className="relative shrink-0 w-[320px] md:w-[420px] aspect-[4/5] rounded-2xl overflow-hidden snap-start group cursor-pointer"
            >
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              >
                <source src={v.src} type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <div className="font-serif text-xl">{v.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const items = [
    { icon: Gem, title: "Премиальные бренды", text: "Работаем только с признанной профессиональной косметикой." },
    { icon: ShieldCheck, title: "Стерильность", text: "Стандарты обработки инструментов медицинского уровня." },
    { icon: Leaf, title: "Бережный уход", text: "Подбираем процедуры под особенности вашей кожи и волос." },
    { icon: Award, title: "Сертифицированные мастера", text: "Регулярные стажировки в России и Европе." },
    { icon: HeartHandshake, title: "Атмосфера комфорта", text: "Спокойствие, ароматы, чай — забота с первой минуты." },
    { icon: Sparkles, title: "Видимый результат", text: "Прозрачные ожидания и долговечный эффект." },
  ];
  return (
    <section className="py-28 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionTitle eyebrow="Почему мы" title="Что делает нас особенными" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
          {items.map((it) => (
            <div key={it.title} data-reveal className="flex gap-5">
              <div
                className="grid h-14 w-14 shrink-0 place-items-center rounded-full"
                style={{ backgroundColor: "#E8DDD3" }}
              >
                <it.icon className="h-6 w-6" style={{ color: "#2F3E4E" }} strokeWidth={1.4} />
              </div>
              <div className="min-w-0">
                <h3 className="font-serif text-xl mb-2">{it.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{it.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Booking() {
  const [serviceId, setServiceId] = useState<string>(SERVICES[0].id);
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const price = useMemo(() => SERVICES.find((s) => s.id === serviceId)?.price ?? 0, [serviceId]);
  const today = new Date().toISOString().split("T")[0];

  // listen to programmatic changes from service cards
  useEffect(() => {
    const el = document.getElementById("booking-service");
    if (!el) return;
    const handler = (e: Event) => setServiceId((e.target as HTMLSelectElement).value);
    el.addEventListener("change", handler);
    return () => el.removeEventListener("change", handler);
  }, []);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      formRef.current?.reset();
      setSubmitted(false);
    }, 5000);
  };

  const fieldCls =
    "w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-[#8CC6E8] focus:border-transparent transition";

  return (
    <section
      id="booking"
      className="py-28 px-6"
      style={{ background: "linear-gradient(180deg, rgba(191,223,242,0.35) 0%, rgba(191,223,242,0.15) 100%)" }}
    >
      <div className="mx-auto max-w-4xl">
        <SectionTitle eyebrow="Запись" title="Онлайн-запись" subtitle="Заполните форму — администратор подтвердит запись в течение 15 минут." />
        <div data-reveal className="rounded-[2rem] bg-white p-8 md:p-12 shadow-[0_30px_80px_-30px_rgba(47,62,78,0.2)]">
          {submitted ? (
            <div className="py-16 text-center">
              <CheckCircle2 className="mx-auto h-16 w-16 mb-6" style={{ color: "#8CC6E8" }} strokeWidth={1.2} />
              <h3 className="font-serif text-3xl mb-3">Ваша заявка принята!</h3>
              <p className="text-muted-foreground">Мы свяжемся с вами в ближайшее время.</p>
            </div>
          ) : (
            <form ref={formRef} onSubmit={onSubmit} className="grid sm:grid-cols-2 gap-5">
              <div className="sm:col-span-2">
                <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">ФИО</label>
                <input required type="text" name="name" placeholder="Иванова Анна" className={fieldCls} />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Номер телефона</label>
                <input required type="tel" name="phone" placeholder="+7 (___) ___-__-__" className={fieldCls} />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Выбор адреса</label>
                <select name="address" className={fieldCls} defaultValue={ADDRESSES[0]}>
                  {ADDRESSES.map((a) => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Услуга</label>
                <select
                  id="booking-service"
                  name="service"
                  className={fieldCls}
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.id}>{s.category} — {s.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Стоимость</label>
                <input readOnly value={`${price.toLocaleString("ru-RU")} ₽`} className={`${fieldCls} bg-muted/50 cursor-default`} />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Мастер</label>
                <select name="master" className={fieldCls} defaultValue={MASTERS[0].name}>
                  {MASTERS.map((m) => <option key={m.name} value={m.name}>{m.name} — {m.role}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Дата</label>
                <input required type="date" name="date" min={today} className={fieldCls} />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Время</label>
                <input required type="time" name="time" className={fieldCls} />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Комментарий</label>
                <textarea name="comment" rows={3} placeholder="Пожелания к мастеру…" className={fieldCls} />
              </div>
              <div className="sm:col-span-2 pt-2">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center rounded-full px-8 py-4 text-sm font-medium text-white transition-colors"
                  style={{ backgroundColor: "#8CC6E8" }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#6FB7E9")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#8CC6E8")}
                >
                  Записаться
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Contacts() {
  return (
    <section id="contacts" className="py-28 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionTitle eyebrow="Контакты" title="Как нас найти" />
        <div className="grid lg:grid-cols-2 gap-10 items-stretch">
          <div data-reveal className="rounded-[2rem] bg-card p-10 border border-border/70 space-y-6">
            <div className="flex gap-4">
              <MapPin className="h-5 w-5 mt-1 shrink-0" style={{ color: "#8CC6E8" }} />
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Адрес</div>
                <div className="text-heading">Театральный проезд 5/1, Moscow, Russia</div>
              </div>
            </div>
            <div className="flex gap-4">
              <Phone className="h-5 w-5 mt-1 shrink-0" style={{ color: "#8CC6E8" }} />
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Телефон</div>
                <a href="tel:+79057872227" className="text-heading">+7(905)787-22-27</a>
              </div>
            </div>
            <div className="flex gap-4">
              <Send className="h-5 w-5 mt-1 shrink-0" style={{ color: "#8CC6E8" }} />
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mb-1">WhatsApp</div>
                <a href="https://wa.me/79057872227" target="_blank" rel="noopener noreferrer" className="text-heading">
                  Написать в WhatsApp
                </a>
              </div>
            </div>
            <div className="flex gap-4">
              <Clock className="h-5 w-5 mt-1 shrink-0" style={{ color: "#8CC6E8" }} />
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Часы работы</div>
                <div className="text-heading">Ежедневно · 10:00 — 22:00</div>
              </div>
            </div>
            <div className="pt-4 flex gap-3">
              <a
                href="https://www.instagram.com/ngb.studio"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @ngb_studio"
                className="grid h-11 w-11 place-items-center rounded-full border border-border hover:bg-secondary transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>
          <div data-reveal className="rounded-[2rem] overflow-hidden min-h-[420px] border border-border/70">
            <iframe
              title="Карта"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2244.893463655947!2d37.6223623767463!3d55.76035287308699!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46b54a5c8a8f2f57%3A0x1a2dd1a62ddb19e6!2sTeatral&#39;nyy%20Proyezd%2C%205%2F1%2C%20Moskva%2C%20Russia%2C%20109012!5e0!3m2!1sen!2skg!4v1782454997686!5m2!1sen!2skg"
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-6 pt-20 pb-10" style={{ backgroundColor: "#2F3E4E", color: "#ffffff" }}>
      <div className="mx-auto max-w-7xl grid md:grid-cols-3 gap-10 pb-12 border-b border-white/10">
        <div>
          <Logo light />
          <p className="mt-5 text-sm text-white/60 max-w-xs leading-relaxed">
            Премиальный салон красоты — пространство, в котором рождается ваша лучшая версия.
          </p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-white/50 mb-4">Контакты</div>
          <div className="space-y-2 text-sm text-white/80">
            <div>Театральный проезд 5/1, Moscow, Russia</div>
            <div>+7(905)787-22-27</div>
            <div>hello@lumiere.salon</div>
          </div>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-white/50 mb-4">Социальные сети</div>
          <div className="flex gap-3">
            <a
              href="https://www.instagram.com/ngb.studio"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @ngb_studio"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/20 hover:bg-white/10 transition-colors"
            >
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl pt-8 text-xs text-white/50 flex flex-wrap justify-between gap-3">
        <div>© {new Date().getFullYear()} NGB.STUDIO. Все права защищены.</div>
        <div>Сделано с любовью к красоте.</div>
      </div>
    </footer>
  );
}
