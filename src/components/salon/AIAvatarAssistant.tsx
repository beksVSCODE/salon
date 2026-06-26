import { useEffect, useRef, useState } from "react";
import { X, Send, Star } from "lucide-react";

type Message = {
  id: string;
  from: "bot" | "user";
  text: string;
};

type QuickReply = {
  label: string;
  action: () => void;
};

type Pose = "idle" | "wave" | "think";

const POSES: Record<Pose, string> = {
  idle: "/avatar/avatar1.png",
  wave: "/avatar/avatar2.png",
  think: "/avatar/avatar3.png",
};

const WHATSAPP_NUMBER = "79057872227";
const GREETED_KEY = "ngb-assistant-greeted";
const TYPING_DELAY = 650;
const IDLE_WAVE_INTERVAL = 5000;
const IDLE_WAVE_DURATION = 1100;

const SERVICE_OPTIONS = [
  { id: "man-classic", label: "Маникюр" },
  { id: "ped-spa", label: "Педикюр" },
  { id: "color-full", label: "Окрашивание" },
  { id: "cut-women", label: "Стрижка" },
  { id: "style-evening", label: "Укладка" },
  { id: "cosm-facial", label: "Косметология" },
];

let messageIdCounter = 0;
function nextId() {
  messageIdCounter += 1;
  return `m-${messageIdCounter}`;
}

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function selectBookingService(serviceId: string) {
  const select = document.getElementById("booking-service") as HTMLSelectElement | null;
  if (!select) return;
  select.value = serviceId;
  select.dispatchEvent(new Event("change", { bubbles: true }));
}

function AvatarFigure({ pose, className }: { pose: Pose; className?: string }) {
  return (
    <img
      src={POSES[pose]}
      alt="Виртуальный помощник"
      className={`pointer-events-none select-none drop-shadow-[0_18px_30px_rgba(47,62,78,0.35)] transition-opacity duration-200 ${className ?? ""}`}
    />
  );
}

function AvatarFace({ pose, size = 36 }: { pose: Pose; size?: number }) {
  return (
    <div
      className="overflow-hidden rounded-full shrink-0"
      style={{ width: size, height: size, backgroundColor: "#E8DDD3" }}
    >
      <img
        src={POSES[pose]}
        alt=""
        className="w-full h-full object-cover object-top scale-[2.3] origin-top transition-opacity duration-200"
      />
    </div>
  );
}

export function AIAvatarAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [quickReplies, setQuickReplies] = useState<QuickReply[]>([]);
  const [feedbackMode, setFeedbackMode] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [pose, setPose] = useState<Pose>("wave");
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  // idle "alive" loop: rest, then a little wave, on repeat — paused while the bot is "thinking"
  useEffect(() => {
    if (isTyping) return;
    setPose("idle");
    const interval = setInterval(() => {
      setPose("wave");
      setTimeout(() => setPose("idle"), IDLE_WAVE_DURATION);
    }, IDLE_WAVE_INTERVAL);
    return () => clearInterval(interval);
  }, [isTyping]);

  const addUserMessage = (text: string) => {
    setMessages((prev) => [...prev, { id: nextId(), from: "user", text }]);
  };

  // shows the "thinking" pose + typing dots for a beat before the reply lands, so the avatar feels present, not instant
  const respond = (text: string, replies: QuickReply[], delay = TYPING_DELAY) => {
    setIsTyping(true);
    setPose("think");
    setQuickReplies([]);
    setTimeout(() => {
      setMessages((prev) => [...prev, { id: nextId(), from: "bot", text }]);
      setQuickReplies(replies);
      setIsTyping(false);
    }, delay);
  };

  const showMainMenu = (text = "Чем ещё могу помочь?") => {
    setFeedbackMode(false);
    respond(text, [
      { label: "Рассказать о салоне", action: handleAbout },
      { label: "Помочь с записью", action: handleBookingHelp },
      { label: "Оставить отзыв", action: handleFeedbackStart },
      { label: "Контакты и адрес", action: handleContacts },
    ]);
  };

  const handleAbout = () => {
    addUserMessage("Расскажи о салоне");
    respond(
      "NGB.STUDIO — премиальный салон красоты в центре Москвы. Мы делаем маникюр, педикюр, окрашивание, стрижки, укладки и косметологию. С нами работают опытные мастера, а материалы — только премиальные бренды.",
      [
        { label: "Посмотреть услуги и цены", action: () => { scrollToSection("services"); showMainMenu(); } },
        { label: "Посмотреть мастеров", action: () => { scrollToSection("masters"); showMainMenu(); } },
        { label: "Назад в меню", action: () => showMainMenu() },
      ],
    );
  };

  const handleBookingHelp = () => {
    addUserMessage("Помоги записаться");
    respond("Конечно! Какая услуга вас интересует? Выберите ниже — я сразу подставлю её в форму записи.", [
      ...SERVICE_OPTIONS.map((s) => ({
        label: s.label,
        action: () => {
          addUserMessage(s.label);
          selectBookingService(s.id);
          respond(
            `Готово! В форме записи уже выбрана услуга «${s.label}». Осталось указать имя, телефон, дату и время — и нажать «Записаться».`,
            [
              { label: "Перейти к форме записи", action: () => { scrollToSection("booking"); showMainMenu(); } },
              { label: "Назад в меню", action: () => showMainMenu() },
            ],
          );
        },
      })),
      { label: "Назад в меню", action: () => showMainMenu() },
    ]);
  };

  const handleContacts = () => {
    addUserMessage("Контакты и адрес");
    respond(
      "Мы находимся по адресу: Театральный проезд 5/1, Москва. Телефон: +7 (905) 787-22-27. Работаем ежедневно с 10:00 до 22:00.",
      [
        { label: "Открыть карту", action: () => { scrollToSection("contacts"); showMainMenu(); } },
        { label: "Назад в меню", action: () => showMainMenu() },
      ],
    );
  };

  const handleFeedbackStart = () => {
    addUserMessage("Хочу оставить отзыв");
    setFeedbackMode(true);
    respond("Буду рада обратной связи! Напишите ваш отзыв в поле ниже, и я отправлю его администратору в WhatsApp.", [
      { label: "Отмена", action: () => showMainMenu() },
    ]);
  };

  const submitFeedback = (text: string) => {
    addUserMessage(text);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Отзыв с сайта: ${text}`)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setFeedbackMode(false);
    respond("Спасибо за отзыв! Я открыла WhatsApp с готовым сообщением — просто отправьте его администратору.", [
      { label: "Рассказать о салоне", action: handleAbout },
      { label: "Помочь с записью", action: handleBookingHelp },
      { label: "Контакты и адрес", action: handleContacts },
    ]);
  };

  const handleFreeText = (text: string) => {
    if (feedbackMode) {
      submitFeedback(text);
      return;
    }
    const lower = text.toLowerCase();
    if (lower.includes("запис")) {
      handleBookingHelp();
    } else if (lower.includes("адрес") || lower.includes("телефон") || lower.includes("контакт") || lower.includes("час")) {
      handleContacts();
    } else if (lower.includes("отзыв")) {
      handleFeedbackStart();
    } else if (lower.includes("салон") || lower.includes("услуг") || lower.includes("цен")) {
      handleAbout();
    } else {
      addUserMessage(text);
      showMainMenu("Я могу рассказать о салоне, помочь с записью или передать ваш отзыв администратору. Выберите вариант ниже:");
    }
  };

  useEffect(() => {
    if (sessionStorage.getItem(GREETED_KEY)) return;
    const timer = setTimeout(() => {
      sessionStorage.setItem(GREETED_KEY, "1");
      setIsOpen(true);
      respond(
        "Здравствуйте! 👋 Я — Мастер, виртуальный помощник NGB.STUDIO. Расскажу о салоне, помогу заполнить запись или передам ваш отзыв администратору.",
        [
          { label: "Рассказать о салоне", action: handleAbout },
          { label: "Помочь с записью", action: handleBookingHelp },
          { label: "Оставить отзыв", action: handleFeedbackStart },
          { label: "Контакты и адрес", action: handleContacts },
        ],
        900,
      );
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, quickReplies, isTyping]);

  const openPanel = () => {
    setIsOpen(true);
    if (messages.length === 0) {
      respond("Здравствуйте! 👋 Я — Мастер, виртуальный помощник NGB.STUDIO. Чем могу помочь?", [
        { label: "Рассказать о салоне", action: handleAbout },
        { label: "Помочь с записью", action: handleBookingHelp },
        { label: "Оставить отзыв", action: handleFeedbackStart },
        { label: "Контакты и адрес", action: handleContacts },
      ]);
    }
  };

  const onSubmitInput = (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setInput("");
    handleFreeText(text);
  };

  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col items-end gap-2">
      {isOpen && (
        <div className="flex h-[480px] w-[340px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-[1.5rem] bg-white shadow-[0_30px_80px_-20px_rgba(47,62,78,0.45)] border border-border/70">
          <div
            className="flex items-center justify-between gap-3 px-4 py-3"
            style={{ backgroundColor: "#2F3E4E" }}
          >
            <div className="flex items-center gap-3">
              <AvatarFace pose={pose} size={36} />
              <div className="text-white">
                <div className="text-sm font-medium">Мастер · NGB.STUDIO</div>
                <div className="text-[11px] text-white/60">{isTyping ? "печатает…" : "онлайн"}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Закрыть"
              className="grid h-8 w-8 place-items-center rounded-full text-white/80 hover:bg-white/10 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[#FAFBFC]">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                {m.from === "bot" && <AvatarFace pose="idle" size={24} />}
                <div
                  className={`max-w-[230px] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${m.from === "bot" ? "ml-2" : ""} ${
                    m.from === "user" ? "text-white" : "bg-white border border-border/70 text-foreground"
                  }`}
                  style={m.from === "user" ? { backgroundColor: "#8CC6E8" } : undefined}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <AvatarFace pose="think" size={24} />
                <div className="ml-2 flex items-center gap-1 rounded-2xl border border-border/70 bg-white px-4 py-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#8CC6E8] animate-assistant-typing-dot" style={{ animationDelay: "0ms" }} />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#8CC6E8] animate-assistant-typing-dot" style={{ animationDelay: "150ms" }} />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#8CC6E8] animate-assistant-typing-dot" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}
            {!isTyping && quickReplies.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1 animate-assistant-pop-in">
                {quickReplies.map((q) => (
                  <button
                    key={q.label}
                    type="button"
                    onClick={q.action}
                    className="rounded-full border px-3 py-1.5 text-xs font-medium transition-colors hover:bg-[#BFDFF2]"
                    style={{ borderColor: "#8CC6E8", color: "#2F3E4E" }}
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form onSubmit={onSubmitInput} className="flex items-center gap-2 border-t border-border/60 px-3 py-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={feedbackMode ? "Напишите ваш отзыв…" : "Напишите вопрос…"}
              className="flex-1 rounded-full border border-border bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#8CC6E8]"
            />
            <button
              type="submit"
              aria-label="Отправить"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-white transition-colors"
              style={{ backgroundColor: "#8CC6E8" }}
            >
              {feedbackMode ? <Star className="h-4 w-4" /> : <Send className="h-4 w-4" />}
            </button>
          </form>
        </div>
      )}

      {!isOpen && (
        <button
          type="button"
          onClick={openPanel}
          aria-label="Открыть помощника"
          className="group relative flex flex-col items-end"
        >
          <div className="mb-1 mr-2 rounded-2xl bg-white px-4 py-2 text-xs font-medium text-[#2F3E4E] shadow-[0_10px_30px_-10px_rgba(47,62,78,0.4)] opacity-0 group-hover:opacity-100 transition-opacity">
            Нужна помощь? 💬
          </div>
          <div className="animate-assistant-bob">
            <AvatarFigure pose={pose} className="h-[150px] w-auto" />
          </div>
        </button>
      )}
    </div>
  );
}
