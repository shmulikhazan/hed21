import FAQ from "./components/FAQ";
import ContactForm from "./components/ContactForm";

// ─── Icons ─────────────────────────────────────────────────────────────────────

function PhoneIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.62 10.79c1.44 2.83 3.76 5.15 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
    </svg>
  );
}

function WhatsAppIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function CheckIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

function StarIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

// ─── Navbar ────────────────────────────────────────────────────────────────────

function Navbar() {
  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-black/60 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl font-black text-white tracking-tight">הד</span>
          <span className="hidden sm:block text-slate-400 text-sm font-medium">| טכנאי תקשורת ורשתות</span>
        </div>
        <div className="flex items-center gap-2">
          <a
            href="tel:0524003832"
            className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-200 shadow-lg shadow-indigo-500/25 cursor-pointer"
            aria-label="חייג להד"
          >
            <PhoneIcon />
            <span className="hidden sm:inline">052-4003832</span>
            <span className="sm:hidden">התקשר</span>
          </a>
          <a
            href="https://wa.me/972524003832"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-9 h-9 bg-[#25D366] hover:bg-[#20c45a] text-white rounded-lg transition-colors duration-150 cursor-pointer"
            aria-label="שלח הודעת וואטסאפ"
          >
            <WhatsAppIcon />
          </a>
        </div>
      </div>
    </nav>
  );
}

// ─── Hero ──────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="min-h-screen pt-16 flex items-center relative overflow-hidden">
      {/* Background blobs */}
      <div
        className="absolute top-[-100px] right-[-100px] w-[600px] h-[600px] bg-[#7C3AED] rounded-full blur-[120px] opacity-10 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-[-50px] left-[-50px] w-[400px] h-[400px] bg-[#2563EB] rounded-full blur-[100px] pointer-events-none"
        style={{ opacity: 0.08 }}
        aria-hidden="true"
      />

      {/* Floating 3D elements */}
      <div
        className="absolute top-1/4 left-[8%] w-12 h-12 rounded-xl border border-white/20 backdrop-blur-sm bg-white/5 rotate-12 pointer-events-none"
        style={{ animation: "float 5s ease-in-out infinite" }}
        aria-hidden="true"
      />
      <div
        className="absolute top-1/3 left-[22%] w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 opacity-80 shadow-lg pointer-events-none"
        style={{ animation: "float-slow 7s ease-in-out infinite" }}
        aria-hidden="true"
      />
      <div
        className="absolute top-[62%] left-[12%] w-10 h-10 rounded-full border-2 border-indigo-400/40 bg-transparent pointer-events-none"
        style={{ animation: "float 6s ease-in-out infinite", animationDelay: "1s" }}
        aria-hidden="true"
      />
      <div
        className="absolute top-[18%] left-[38%] w-6 h-6 rounded-md bg-gradient-to-br from-violet-500/30 to-indigo-500/30 border border-white/10 rotate-45 pointer-events-none"
        style={{ animation: "float-slow 8s ease-in-out infinite", animationDelay: "2s" }}
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 w-full">
        <div className="grid lg:grid-cols-[1fr_360px] gap-12 lg:gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-indigo-500/15 border border-indigo-400/30 rounded-full px-4 py-1.5 mb-8">
              <span className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse flex-shrink-0" aria-hidden="true" />
              <span className="text-indigo-300 text-sm font-medium">15 שנה ניסיון · 10 מהן בסלקום · 1,000+ עבודות</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-6">
              הטכנאי של הספקית אמר{" "}
              <span className="text-indigo-400">&quot;הכל תקין&quot;</span>
              {" "}ויצא.
              <br className="hidden sm:block" />
              <span className="text-slate-300"> האינטרנט עדיין לא עובד.</span>
            </h1>

            <p className="text-slate-400 text-lg sm:text-xl leading-relaxed mb-8 max-w-xl">
              אני הד, טכנאי תקשורת ורשתות עם 15 שנות ניסיון, מתוכן 10 בסלקום.
              אני מגיע אליך{" "}
              <strong className="text-white font-bold">מהיום להיום</strong>,
              מאתר את שורש הבעיה ומסביר לך בדיוק מה קורה. בלי להפנות אותך לאף אחד אחר.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <a
                href="tel:0524003832"
                className="inline-flex items-center gap-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white px-7 py-3.5 rounded-xl font-bold text-lg transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
                style={{ boxShadow: "0 0 24px rgba(99, 102, 241, 0.35)" }}
              >
                <PhoneIcon className="w-5 h-5" />
                לקביעת ביקור להיום
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 text-white px-7 py-3.5 rounded-xl font-semibold text-lg transition-all duration-150 hover:bg-white/5 cursor-pointer"
              >
                שלח הודעה
              </a>
            </div>

            <div className="flex items-center gap-2 text-slate-400">
              <svg className="w-4 h-4 text-indigo-400 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
              <span className="text-sm">זמינות גבוהה — השרון, דרום מרכז וצפון</span>
            </div>
          </div>

          {/* Photo */}
          <div className="hidden lg:block">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-white/5 backdrop-blur-sm flex flex-col items-center justify-center gap-4">
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none z-10" />
              <svg className="w-20 h-20 text-slate-600 relative z-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
              <p className="text-slate-600 text-sm text-center px-8 leading-relaxed relative z-0">
                הוסף תמונת הד בשטח:<br />
                <code className="text-slate-700 text-xs">public/had-photo.jpg</code>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Problem ───────────────────────────────────────────────────────────────────

function Problem() {
  return (
    <section className="py-20 lg:py-28 border-t border-white/5">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-black text-white mb-3 leading-tight">
          יש לך אינטרנט בבית. אבל הוא לא באמת עובד.
        </h2>
        <div className="w-14 h-1.5 bg-indigo-500 mb-8 rounded-full" aria-hidden="true" />

        <div className="text-slate-300 text-lg leading-relaxed space-y-5">
          <p>
            אתה יודע את התחושה.{" "}
            <strong className="text-white">הילד יושב בחדר שלו ואין לו אינטרנט</strong>, אתה בפינת העבודה והרשת נופלת בדיוק כשאתה בזום חשוב, הסלון קולט מצוין אבל המטבח כמו מדבר שממה.
          </p>
          <p>
            ניסית לאפס את הנתב. ניסית להזיז אותו. ניסית להתקשר למוקד. שלחו לך טכנאי שבדק את הקו,{" "}
            <strong className="text-white">אמר שהכל תקין מצדם</strong> ויצא.
          </p>
          <p>ועדיין, שום דבר לא השתנה.</p>
        </div>

        <div className="mt-8 p-6 bg-white/5 backdrop-blur-sm border border-white/10 border-s-4 border-s-indigo-500 rounded-2xl">
          <p className="text-slate-200 font-semibold text-lg leading-relaxed">
            הטכנאי מטעם חברת התקשורת אחראי על הקו{" "}
            <em className="not-italic text-indigo-300">עד הדירה שלך בלבד</em>. מה שקורה בתוך הבית — הרשת הפנימית, ארון התקשורת, נקודות הרשת, הנתב, הכבלים — זה לא בתחום שלו. ואף אחד לא ישלח אותו לטפל בזה.
          </p>
        </div>

        <div className="mt-6 text-slate-300 text-lg leading-relaxed space-y-5">
          <p>
            ולכן, אנשים חיים שנים עם אינטרנט חצי-עובד. מתרגלים לניתוקים, לנקודות מתות, להפעיל מחדש את הנתב פעמיים בשבוע.
          </p>
          <p className="text-white font-bold text-xl">
            לא בגלל שאין מה לעשות. אלא בגלל שאף אחד לא הסביר להם שיש פתרון.
          </p>
          <p>וברוב המקרים, הפתרון פשוט יותר ממה שחשבת.</p>
        </div>
      </div>
    </section>
  );
}

// ─── Stats ─────────────────────────────────────────────────────────────────────

function Stats() {
  const items = [
    { value: "15", label: "שנות ניסיון בתחום" },
    { value: "10", label: "שנים בשטח בסלקום" },
    { value: "1,000+", label: "לקוחות מרוצים" },
  ];

  return (
    <section className="py-14 border-t border-white/5 relative">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
        <div className="w-[800px] h-[300px] bg-indigo-600/10 rounded-full blur-3xl" />
      </div>
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 sm:p-12">
          <div className="grid grid-cols-3 gap-6 sm:gap-10">
            {items.map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-1.5 tabular-nums">{s.value}</div>
                <div className="text-indigo-300 text-sm sm:text-base font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Credibility ───────────────────────────────────────────────────────────────

function Credibility() {
  const points = [
    'הסמכה כמנהל רשת מטעם משרד התמ"ת',
    "עובד לבד — שירות אישי לחלוטין",
    "כשאתה מתקשר, אתה מדבר ישירות איתי",
    "מעל 1,000 לקוחות מרוצים",
  ];

  return (
    <section className="py-20 lg:py-28 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight mb-2">
              15 שנה בתחום.
            </h2>
            <h2 className="text-3xl sm:text-4xl font-black text-indigo-400 leading-tight mb-4">
              10 מהן מבפנים בסלקום.
            </h2>
            <div className="w-14 h-1.5 bg-indigo-500 mb-8 rounded-full" aria-hidden="true" />
            <div className="text-slate-300 text-lg leading-relaxed space-y-4">
              <p>
                עבדתי 10 שנים כטכנאי ואיש רשתות בסלקום. לא כנציג שירות לקוחות —{" "}
                <strong className="text-white">בשטח, בבתים ובמשרדים, עם הידיים</strong>, מטפל בתקלות מכל הסוגים.
              </p>
              <p>
                ראיתי מבפנים איך חברות תקשורת עובדות. ידעתי בדיוק מה הן אחראיות לו, מה הן שולחות הלאה, ומה הן פשוט לא יגיעו לטפל בו לעולם.
              </p>
              <p>
                היום, אני יודע לאבחן תקלה תוך דקות. ויודע להסביר לך בשפה פשוטה —{" "}
                <strong className="text-white">כדי שתדע בדיוק מה קורה בבית שלך.</strong>
              </p>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-indigo-500/15 rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h3 className="text-white text-lg font-bold">נקודות אמינות</h3>
            </div>
            <ul className="space-y-4">
              {points.map((point, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-indigo-500/20 flex items-center justify-center">
                    <CheckIcon className="w-3 h-3 text-indigo-400" />
                  </div>
                  <span className="text-slate-300">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Mechanism ─────────────────────────────────────────────────────────────────

function Mechanism() {
  const steps = [
    {
      num: "01",
      title: "מאתר את שורש הבעיה",
      desc: 'לא מחליף ציוד בלי סיבה, לא "מאפס" בלי להבין למה. אני מאבחן לעומק ומוצא מה גרם לבעיה מלכתחילה.',
    },
    {
      num: "02",
      title: "מסביר לך מה בדיוק קרה",
      desc: "אתה יוצא מהביקור עם הבנה, לא עם ספק. אני מסביר בשפה פשוטה — מה תיקנתי ולמה.",
    },
    {
      num: "03",
      title: "מנחה אותך מול הספקית",
      desc: "אם הבעיה היא באחריות חברת התקשורת, אגיד לך את זה ישר ואסביר לך בדיוק מה לדרוש מהם — כדי שיגיעו ויתקנו על חשבונם.",
    },
  ];

  return (
    <section className="py-20 lg:py-28 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-3 leading-tight">
            אני לא מגיע,{" "}
            <span className="text-indigo-400">&quot;עושה משהו&quot;</span> ויוצא.
          </h2>
          <p className="text-slate-300 text-xl font-semibold">אני פותר.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <div
              key={i}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-7 hover:bg-white/[0.08] hover:border-indigo-500/30 transition-colors duration-200"
            >
              <div className="text-5xl font-black text-indigo-500/20 mb-4 font-mono tabular-nums leading-none">{step.num}</div>
              <h3 className="text-white text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-slate-400 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        <p className="text-center text-slate-300 text-lg mt-12">
          ולכן,{" "}
          <strong className="text-white">רוב הלקוחות שלי לא מתקשרים אלי שוב לאותה בעיה.</strong>
        </p>
      </div>
    </section>
  );
}

// ─── Availability ──────────────────────────────────────────────────────────────

function Availability() {
  const rows = [
    { label: "זמן תגובה", before: "3–5 ימי עסקים", after: "עוד היום" },
    { label: "מי עונה לטלפון", before: "מוקד שירות", after: "ישירות הד" },
    { label: "תיאום ביקור", before: "נחזור אליך...", after: "קובעים בשיחה" },
    { label: "חלון הגעה", before: "8:00–16:00", after: "טווח סביר שנסכם" },
  ];

  return (
    <section className="py-20 lg:py-28 border-t border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-3 leading-tight">
            לא{" "}
            <span className="text-slate-500 line-through decoration-2">
              &quot;נחזור אליך בתוך 3–5 ימי עסקים.&quot;
            </span>
          </h2>
          <p className="text-2xl font-black text-indigo-400">מהיום להיום.</p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm">
          <div className="grid grid-cols-3 bg-white/[0.08] text-sm font-semibold">
            <div className="p-4" />
            <div className="p-4 text-center text-slate-400 text-xs uppercase tracking-widest">שאר הטכנאים</div>
            <div className="p-4 text-center text-white text-xs uppercase tracking-widest bg-indigo-600/20 border-s border-indigo-500/30">הד</div>
          </div>
          {rows.map((row, i) => (
            <div key={i} className="grid grid-cols-3 text-sm border-t border-white/5">
              <div className="p-4 font-semibold text-slate-200">{row.label}</div>
              <div className="p-4 text-center text-slate-500">{row.before}</div>
              <div className="p-4 text-center font-bold text-white bg-indigo-600/10 border-s border-indigo-500/20">{row.after}</div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-slate-400 text-lg leading-relaxed text-center">
          אני עובד לבד, ולכן אני מתאם ישירות מולך. אין מרכז שליחויות, אין מוקד שמעביר הודעות.{" "}
          <strong className="text-white">אתה מתקשר אליי, אנחנו מסכמים ואני מגיע.</strong>
        </p>
      </div>
    </section>
  );
}

// ─── Services ──────────────────────────────────────────────────────────────────

function Services() {
  const services = [
    {
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" /></svg>,
      title: "תקלות אינטרנט ורשת ביתית",
      desc: "ניתוקים תכופים, אינטרנט איטי, רשת שנופלת בשעות עומס. מאתר את שורש הבעיה ופותר בביקור אחד.",
    },
    {
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2" /></svg>,
      title: "התקנת נקודות רשת",
      desc: "חיבור קווי לחדרים בבית, מנקודה אחת ועד פריסת תשתית מלאה לכל הדירה. עבודה נקייה, כבלים מסודרים.",
    },
    {
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>,
      title: "סיבים אופטיים",
      desc: "התקנה, חיבור והגדרה מול כל ספקית. כולל מעבר בין ספקיות ווידוא שהתשתית החדשה עובדת.",
    },
    {
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" /></svg>,
      title: "Wi-Fi ונקודות מתות",
      desc: "פתרון נקודות מתות, הגדרה נכונה של הנתב, שיפור כיסוי. לא מוכר לך מגדיל טווח — פותר מהשורש.",
    },
    {
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8} aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" strokeLinecap="round" strokeLinejoin="round" /><path strokeLinecap="round" strokeLinejoin="round" d="M3 9h18M9 21V9" /></svg>,
      title: "ארון תקשורת",
      desc: "סידור, ניקוי ותיקון ארון תקשורת. מסדר, מתייג ומוודא שהכל עובד. הרבה בתים עם ארון שאיש לא נגע בו.",
    },
    {
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><circle cx="12" cy="12" r="3" /></svg>,
      title: "הגדרת נתבים פרטיים",
      desc: "הגדרה מלאה של נתב שרכשת בעצמך — אבטחת רשת, QoS, רשת אורחים נפרדת, סיסמאות, firmware.",
    },
  ];

  return (
    <section id="services" className="py-20 lg:py-28 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">מה אני עושה</h2>
          <div className="w-14 h-1.5 bg-indigo-500 mx-auto rounded-full" aria-hidden="true" />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div
              key={i}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-white/20 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-200"
            >
              <div className="w-12 h-12 bg-indigo-500/15 rounded-xl flex items-center justify-center mb-4 text-indigo-400">
                {s.icon}
              </div>
              <h3 className="text-white text-lg font-bold mb-2">{s.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Who Is It For ─────────────────────────────────────────────────────────────

function WhoIsItFor() {
  const personas = [
    {
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>,
      title: "עברת דירה לאחרונה",
      desc: 'ומגלה שהתשתית שמצאת לא עובדת כמו שציפית. ארון התקשורת נראה כמו שדה מוקשים ואיש לא הסביר מה חובר למה.',
    },
    {
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
      title: "עובד מהבית",
      desc: "כל ניתוק קטן עולה לך בשיחת זום שנפלה, בקובץ שלא עלה. האינטרנט עובד לגלישה, אבל לא לעבודה יומיומית.",
    },
    {
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12h.01M3 12h.01M12 21v.01M12 3v.01" /></svg>,
      title: "נקודה מתה בבית",
      desc: 'חדר ממ"ד, חדר עבודה, מרפסת — שהאינטרנט פשוט לא מגיע אליה. ניסית מגדילי טווח, שום דבר לא עזר באמת.',
    },
    {
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>,
      title: "הנתב שלך ישן או לא מוגדר",
      desc: "חברת התקשורת הגדירה אותו פעם אחת וזהו. לא הוגדרה רשת נפרדת לאורחים, לא חולקו תדרים. אתה יודע שאפשר יותר טוב.",
    },
    {
      icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
      title: "שלחו לך טכנאי ולא עזר",
      desc: "יצא בלי פתרון ואתה כבר לא יודע למי לפנות. זה בדיוק מה שאני עושה כל יום — לפתור מה שאחרים לא הצליחו.",
    },
  ];

  return (
    <section className="py-20 lg:py-28 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">מתי כדאי להתקשר אליי</h2>
          <div className="w-14 h-1.5 bg-indigo-500 mx-auto rounded-full" aria-hidden="true" />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {personas.map((p, i) => (
            <div
              key={i}
              className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-colors duration-200 ${i === 4 ? "sm:col-span-2 lg:col-span-1 lg:col-start-2" : ""}`}
            >
              <div className="w-12 h-12 bg-white/[0.08] rounded-xl flex items-center justify-center mb-4 text-slate-300">
                {p.icon}
              </div>
              <h3 className="text-white text-lg font-bold mb-2">{p.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ───────────────────────────────────────────────────────────────────────

const faqItems = [
  {
    question: 'התקשרתי לספקית וטכנאי שלהם כבר בא. הוא אמר שהכל תקין.',
    answer: "זה בדיוק הסיפור שאני שומע הכי הרבה. הטכנאי של הספקית בדק את מה שהוא אחראי עליו — הקו עד הדירה שלך — ומצא שם הכל תקין. אבל הרשת הפנימית, נקודות הרשת, הכבלים, ארון התקשורת, הנתב — זה לא בתחום שלו. אני מטפל בדיוק בחלק שהוא לא נגע בו.",
  },
  {
    question: "ניסיתי כבר טכנאי פרטי ולא עזר.",
    answer: "שאלה אחת: הוא הסביר לך מה בדיוק הוא בדק ומה מצא? אם לא — ייתכן שלא הגיע לשורש הבעיה. אני מתחיל כל ביקור מאיפס, עם אבחון מלא, ולא יוצא לפני שאני מבין מה גרם לתקלה.",
  },
  {
    question: "אני לא בטוח שהבעיה אצלי ולא בחברת התקשורת.",
    answer: "בדיוק בגלל זה שווה שאגיע. אני יודע לאבחן בדיוק איפה נמצאת הבעיה. אם היא בצד שלהם, אגיד לך את זה ישר, אסביר לך מה לדרוש ומה הם מחויבים לתקן. לא תשלם על משהו שאינו באחריותי.",
  },
  {
    question: "אולי אני פשוט צריך לשדרג את חבילת האינטרנט שלי?",
    answer: "אולי. אבל ברוב המקרים הבעיה היא לא בחבילה אלא בתשתית הפנימית. אנשים שמשלמים על גיגה ומקבלים 100 מגה — לרוב הבעיה היא בנתב הישן, בכבל שמחובר לשקע לא תקין, או בהגדרות שלא עודכנו. לפני שאתה משלם יותר, כדאי לוודא שמה שיש עובד.",
  },
  {
    question: "האם יש אחריות על העבודה?",
    answer: "יש. אחריות מלאה ל-3 חודשים על כל עבודה שאני מבצע. אם אחרי הביקור חזרה אותה בעיה שטיפלתי בה — אחזור ואטפל בלי שאלות. התנאי היחיד הוא שלא הוחלפה ספקית התקשורת בבית באותה תקופה.",
  },
  {
    question: "מתי אתה יכול להגיע?",
    answer: 'ברוב המקרים, עוד היום. פנייה בבוקר מאפשרת לרוב ביקור באותו היום. אני מתאם ישירות מולך ונותן לך טווח שעות סביר — לא "יגיעו אליך בין 8 בבוקר ל-4 אחר הצהריים."',
  },
];

function FAQSection() {
  return (
    <section id="faq" className="py-20 lg:py-28 border-t border-white/5">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">
            כמה דברים שסביר שעולים לך בראש
          </h2>
          <div className="w-14 h-1.5 bg-indigo-500 mx-auto rounded-full" aria-hidden="true" />
        </div>
        <FAQ items={faqItems} />
      </div>
    </section>
  );
}

// ─── Testimonials ──────────────────────────────────────────────────────────────

function Testimonials() {
  const items = [
    {
      quote: "הגיע תוך שעתיים, אבחן את הבעיה תוך 20 דקות ותיקן את מה שטכנאי הספקית לא נגע בו. מאז 3 חודשים — אפס ניתוקים.",
      name: "דני ל.",
      city: "כפר סבא",
    },
    {
      quote: "עובד מהבית כבר שנתיים עם Wi-Fi גרוע בחדר העבודה. ביקור אחד וזה נגמר. הסביר לי בדיוק מה הבעיה ואיך תיקן. מקצועי לחלוטין.",
      name: "מיכל ר.",
      city: "רמת השרון",
    },
    {
      quote: "ארון התקשורת שלי היה כאוס מוחלט. הד הגיע, סידר הכל, תייג כל כבל ווידא שהכל עובד. שירות שלא מצאתי בשום מקום אחר.",
      name: "יוסי מ.",
      city: "הרצליה",
    },
  ];

  return (
    <section className="py-20 lg:py-28 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">מה אומרים הלקוחות</h2>
          <div className="w-14 h-1.5 bg-indigo-500 mx-auto rounded-full" aria-hidden="true" />
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-7 flex flex-col gap-4">
              <div className="flex gap-0.5" aria-label="דירוג 5 מתוך 5 כוכבים">
                {Array.from({ length: 5 }).map((_, j) => (
                  <StarIcon key={j} className="w-4 h-4 text-indigo-400" />
                ))}
              </div>
              <blockquote className="text-slate-300 leading-relaxed text-base flex-1">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <footer className="text-white font-semibold text-sm">
                {t.name}{" "}
                <span className="text-slate-500 font-normal">· {t.city}</span>
              </footer>
            </div>
          ))}
        </div>
        <p className="text-center text-slate-700 text-xs mt-8">
          * יש להחליף בביקורות אמיתיות מהלקוחות שלך
        </p>
      </div>
    </section>
  );
}

// ─── Contact Section ───────────────────────────────────────────────────────────

function ContactSection() {
  const trustPoints = [
    "זמינות גבוהה — מהיום להיום",
    "שירות אישי, אתה מדבר ישירות איתי",
    "אחריות מלאה ל-3 חודשים על כל עבודה",
  ];

  return (
    <section id="contact" className="py-20 lg:py-28 border-t border-white/5 relative">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
        <div className="w-[700px] h-[400px] bg-violet-600/8 rounded-full blur-3xl" />
      </div>
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4 leading-tight">
              יש לך תקלה? בוא נסגור את זה{" "}
              <span className="text-indigo-400">היום.</span>
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              אני אגיע, אאבחן ואסביר לך בדיוק מה קורה. בלי לחכות שבוע, בלי לשמוע &quot;הכל תקין מצדנו&quot; ובלי הפתעות.
            </p>

            <ul className="space-y-4 mb-8">
              {trustPoints.map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center">
                    <CheckIcon className="w-3.5 h-3.5 text-indigo-400" />
                  </div>
                  <span className="text-slate-300">{item}</span>
                </li>
              ))}
            </ul>

            <a
              href="tel:0524003832"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white px-7 py-4 rounded-xl font-bold text-xl transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
              style={{ boxShadow: "0 0 24px rgba(99, 102, 241, 0.35)" }}
            >
              <PhoneIcon className="w-6 h-6" />
              052-4003832
            </a>

            <div className="mt-5">
              <a
                href="https://wa.me/972524003832"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#25D366] hover:text-[#20c45a] font-semibold transition-colors duration-150 cursor-pointer"
              >
                <WhatsAppIcon className="w-5 h-5" />
                שלח הודעה בוואטסאפ
              </a>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-7">
            <h3 className="text-white text-xl font-bold mb-6">שלח הודעה ואחזור אליך בהקדם</h3>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ────────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="bg-black py-8 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-slate-600 text-sm">הד | טכנאי תקשורת ורשתות | השרון, דרום מרכז וצפון</p>
        <p className="text-slate-700 text-xs mt-1">
          &copy; {new Date().getFullYear()} כל הזכויות שמורות
        </p>
      </div>
    </footer>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Problem />
      <Stats />
      <Credibility />
      <Mechanism />
      <Availability />
      <Services />
      <WhoIsItFor />
      <FAQSection />
      <Testimonials />
      <ContactSection />
      <Footer />
    </main>
  );
}
