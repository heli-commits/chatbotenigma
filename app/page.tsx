"use client";

import { useState } from "react";

// ─── Icons ────────────────────────────────────────────────────────────────────

function CheckIcon() {
  return (
    <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 00-1.414 0L8 12.586 4.707 9.293a1 1 0 00-1.414 1.414l4 4a1 1 0 001.414 0l8-8a1 1 0 000-1.414z" clipRule="evenodd" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg className="w-5 h-5 flex-shrink-0 text-gray-300" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
  );
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const plans = [
  {
    id: "starter",
    name: "מתחיל",
    tagline: "אידיאלי לעסקים קטנים שרק מתחילים",
    monthlyPrice: 199,
    yearlyPrice: 159,
    color: "default",
    cta: "התחל בחינם",
    ctaStyle: "outline",
    features: [
      { text: "עד 500 שיחות בחודש", included: true },
      { text: "יומן שיחות", included: true },
      { text: "אינטגרציה עם חנות", included: true },
      { text: "צ'אטבוט מותאם אישית", included: true },
      { text: "תמיכה דרך אימייל", included: true },
      { text: "ניהול לקוחות", included: false },
      { text: "אוטומציות", included: false },
      { text: "קמפיינים שיווקיים", included: false },
      { text: "ניתוחים מתקדמים", included: false },
      { text: "ניהול צוות", included: false },
    ],
  },
  {
    id: "business",
    name: "עסקי",
    tagline: "הכי פופולרי – לעסקים בצמיחה",
    monthlyPrice: 499,
    yearlyPrice: 399,
    color: "popular",
    badge: "הכי פופולרי",
    cta: "התחל עכשיו",
    ctaStyle: "filled-white",
    features: [
      { text: "עד 2,000 שיחות בחודש", included: true },
      { text: "יומן שיחות", included: true },
      { text: "אינטגרציה עם חנות", included: true },
      { text: "צ'אטבוט מותאם אישית", included: true },
      { text: "תמיכה מועדפת", included: true },
      { text: "ניהול לקוחות", included: true },
      { text: "אוטומציות", included: true },
      { text: "קמפיינים שיווקיים", included: true },
      { text: "ניתוחים מתקדמים", included: false },
      { text: "ניהול צוות (עד 3)", included: true },
    ],
  },
  {
    id: "enterprise",
    name: "ארגוני",
    tagline: "לעסקים גדולים עם צרכים מורכבים",
    monthlyPrice: 999,
    yearlyPrice: 799,
    color: "default",
    cta: "דברו איתנו",
    ctaStyle: "filled-orange",
    features: [
      { text: "שיחות ללא הגבלה", included: true },
      { text: "יומן שיחות", included: true },
      { text: "אינטגרציה עם חנות", included: true },
      { text: "צ'אטבוט מותאם אישית", included: true },
      { text: "תמיכה 24/7", included: true },
      { text: "ניהול לקוחות", included: true },
      { text: "אוטומציות", included: true },
      { text: "קמפיינים שיווקיים", included: true },
      { text: "ניתוחים מתקדמים", included: true },
      { text: "ניהול צוות ללא הגבלה", included: true },
    ],
  },
];

const faqs = [
  {
    q: "האם יש תקופת ניסיון חינמית?",
    a: "כן! כל תוכנית כוללת 14 יום ניסיון ללא עלות וללא צורך בכרטיס אשראי.",
  },
  {
    q: "עם אילו פלטפורמות Chatpod מתחבר?",
    a: "Chatpod תומך ב-WooCommerce, Shopify, Wix ו-Magento. ניתן לחבר אותו לכל אתר באמצעות snippet קוד פשוט.",
  },
  {
    q: "מה קורה אם אעבור את מכסת השיחות?",
    a: "תקבל התראה לפני שתגיע למגבלה. תוכל לשדרג תוכנית בכל עת, או לרכוש חבילת שיחות נוספת.",
  },
  {
    q: "האם ניתן לשנות תוכנית בכל עת?",
    a: "כמובן. ניתן לשדרג או לשנמך תוכנית בכל עת מלוח הניהול. החיוב מותאם באופן יחסי.",
  },
  {
    q: "האם המידע שלי מאובטח?",
    a: "כן. כל הנתונים מוצפנים ב-TLS ומאוחסנים בשרתים בישראל בהתאם לתקנות הגנת הפרטיות.",
  },
];

// ─── Components ───────────────────────────────────────────────────────────────

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg flex items-center justify-center shadow">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
              <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z" />
            </svg>
          </div>
          <span className="text-xl font-bold text-gray-900">chatpod</span>
          <span className="text-xl font-light text-orange-500">ai</span>
        </div>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-8 text-sm text-gray-600 font-medium">
          <a href="#" className="hover:text-orange-500 transition-colors">תכונות</a>
          <a href="#" className="hover:text-orange-500 transition-colors">אינטגרציות</a>
          <a href="#pricing" className="text-orange-500 font-semibold">תמחור</a>
          <a href="#" className="hover:text-orange-500 transition-colors">בלוג</a>
        </div>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <a href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
            התחברות
          </a>
          <a
            href="#"
            className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-5 py-2 rounded-lg transition-colors shadow-sm"
          >
            התחל בחינם
          </a>
        </div>
      </div>
    </nav>
  );
}

function BillingToggle({
  yearly,
  onToggle,
}: {
  yearly: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-center gap-4 mt-8">
      <span className={`text-sm font-medium ${!yearly ? "text-gray-900" : "text-gray-400"}`}>
        חיוב חודשי
      </span>
      <button
        onClick={onToggle}
        className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors focus:outline-none ${
          yearly ? "bg-orange-500" : "bg-gray-300"
        }`}
        aria-label="Toggle billing period"
      >
        <span
          className={`toggle-pill inline-block h-5 w-5 rounded-full bg-white shadow-md ${
            yearly ? "translate-x-2" : "translate-x-7"
          }`}
        />
      </button>
      <span className={`text-sm font-medium flex items-center gap-2 ${yearly ? "text-gray-900" : "text-gray-400"}`}>
        חיוב שנתי
        <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">
          חסכון 20%
        </span>
      </span>
    </div>
  );
}

function PricingCard({ plan, yearly }: { plan: (typeof plans)[0]; yearly: boolean }) {
  const price = yearly ? plan.yearlyPrice : plan.monthlyPrice;
  const isPopular = plan.color === "popular";

  return (
    <div
      className={`relative rounded-2xl p-8 flex flex-col h-full transition-transform hover:-translate-y-1 duration-300 ${
        isPopular
          ? "card-popular text-white shadow-2xl shadow-orange-200 scale-105"
          : "bg-white border border-gray-100 shadow-md hover:shadow-lg"
      }`}
    >
      {/* Badge */}
      {plan.badge && (
        <div className="absolute -top-4 right-1/2 translate-x-1/2">
          <span className="bg-yellow-400 text-gray-900 text-xs font-bold px-4 py-1.5 rounded-full shadow">
            ⭐ {plan.badge}
          </span>
        </div>
      )}

      {/* Header */}
      <div className="mb-6">
        <h3 className={`text-2xl font-bold ${isPopular ? "text-white" : "text-gray-900"}`}>
          {plan.name}
        </h3>
        <p className={`text-sm mt-1 ${isPopular ? "text-orange-100" : "text-gray-500"}`}>
          {plan.tagline}
        </p>
      </div>

      {/* Price */}
      <div className="mb-8">
        <div className="flex items-end gap-1">
          <span className={`text-5xl font-extrabold ${isPopular ? "text-white" : "text-gray-900"}`}>
            ₪{price.toLocaleString()}
          </span>
          <span className={`text-sm mb-2 ${isPopular ? "text-orange-100" : "text-gray-400"}`}>
            / חודש
          </span>
        </div>
        {yearly && (
          <p className={`text-xs mt-1 ${isPopular ? "text-orange-100" : "text-gray-400"}`}>
            חיוב שנתי – ₪{(price * 12).toLocaleString()} לשנה
          </p>
        )}
      </div>

      {/* CTA Button */}
      <a
        href="#"
        className={`block text-center font-semibold py-3 rounded-xl mb-8 transition-all ${
          plan.ctaStyle === "filled-white"
            ? "bg-white text-orange-600 hover:bg-orange-50 shadow"
            : plan.ctaStyle === "filled-orange"
            ? "bg-orange-500 text-white hover:bg-orange-600 shadow"
            : "border-2 border-orange-400 text-orange-500 hover:bg-orange-50"
        }`}
      >
        {plan.cta}
      </a>

      {/* Divider */}
      <div className={`border-t mb-6 ${isPopular ? "border-orange-400" : "border-gray-100"}`} />

      {/* Features */}
      <ul className="space-y-3 flex-1">
        {plan.features.map((f) => (
          <li key={f.text} className="flex items-center gap-3">
            <span className={f.included ? (isPopular ? "text-white" : "text-orange-500") : ""}>
              {f.included ? <CheckIcon /> : <XIcon />}
            </span>
            <span
              className={`text-sm ${
                f.included
                  ? isPopular
                    ? "text-white"
                    : "text-gray-700"
                  : "text-gray-300"
              }`}
            >
              {f.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-100 rounded-xl overflow-hidden bg-white shadow-sm">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-right gap-4"
      >
        <span className="font-semibold text-gray-800 text-sm">{q}</span>
        <span
          className={`text-orange-500 transition-transform duration-200 flex-shrink-0 ${
            open ? "rotate-45" : ""
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </span>
      </button>
      {open && (
        <div className="px-6 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-50">
          {a}
        </div>
      )}
    </div>
  );
}

// ─── Stats Bar ────────────────────────────────────────────────────────────────

function StatsBar() {
  const stats = [
    { label: "לקוחות פעילים", value: "+500" },
    { label: "שיחות בחודש", value: "1M+" },
    { label: "עלייה בהמרות", value: "37%" },
    { label: "זמן תגובה ממוצע", value: "< 1 שנ'" },
  ];
  return (
    <div className="bg-white border-y border-gray-100 py-8 mt-16">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="text-3xl font-extrabold text-orange-500">{s.value}</p>
            <p className="text-sm text-gray-500 mt-1">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function PricingPage() {
  const [yearly, setYearly] = useState(false);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section id="pricing" className="gradient-hero pt-20 pb-8 text-center px-6">
        <div className="max-w-2xl mx-auto">
          <span className="inline-block bg-orange-100 text-orange-600 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            תמחור שקוף
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            בחר את התוכנית{" "}
            <span className="text-orange-500">המתאימה לעסק שלך</span>
          </h1>
          <p className="text-gray-500 mt-4 text-lg">
            14 יום ניסיון חינמי בכל תוכנית. ללא כרטיס אשראי. ביטול בכל עת.
          </p>
          <BillingToggle yearly={yearly} onToggle={() => setYearly(!yearly)} />
        </div>
      </section>

      {/* Stats */}
      <StatsBar />

      {/* Pricing cards */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {plans.map((plan) => (
            <PricingCard key={plan.id} plan={plan} yearly={yearly} />
          ))}
        </div>
      </section>

      {/* Feature highlight */}
      <section className="bg-white border-y border-gray-100 py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-12">
            למה עסקים בוחרים ב-Chatpod AI?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "🤖",
                title: "AI שמכיר את המוצרים שלך",
                desc: "הצ'אטבוט מתחבר לקטלוג המוצרים ומגיש המלצות רלוונטיות בזמן אמת.",
              },
              {
                icon: "📊",
                title: "לוח בקרה מלא",
                desc: "עקוב אחרי שיחות, קליקים על מוצרים, הוספות לעגלה ורכישות — כל הנתונים במקום אחד.",
              },
              {
                icon: "⚡",
                title: "אוטומציות חכמות",
                desc: "הגדר מסרים אוטומטיים, קמפיינים ממוקדים ותגובות לאירועים — ללא קידוד.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="text-center p-6 rounded-2xl border border-gray-100 hover:border-orange-200 hover:shadow-md transition-all"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-6 py-20">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-10">
          שאלות נפוצות
        </h2>
        <div className="space-y-3">
          {faqs.map((faq) => (
            <FaqItem key={faq.q} q={faq.q} a={faq.a} />
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-gradient-to-br from-orange-500 to-orange-600 py-20 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            מוכן לשדרג את חווית הלקוח?
          </h2>
          <p className="text-orange-100 text-lg mb-8">
            הצטרף ל-500+ עסקים שכבר מוכרים יותר עם Chatpod AI.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#"
              className="bg-white text-orange-600 font-bold px-8 py-4 rounded-xl hover:bg-orange-50 transition-colors shadow-lg text-sm"
            >
              התחל ניסיון חינמי
            </a>
            <a
              href="#"
              className="border-2 border-white text-white font-bold px-8 py-4 rounded-xl hover:bg-orange-400 transition-colors text-sm"
            >
              דברו איתנו
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-10 px-6 text-center text-sm">
        <div className="flex items-center justify-center gap-2 mb-3">
          <span className="text-white font-bold text-lg">chatpod</span>
          <span className="text-orange-400 font-light text-lg">ai</span>
        </div>
        <p>© {new Date().getFullYear()} Chatpod AI. כל הזכויות שמורות.</p>
        <div className="flex justify-center gap-6 mt-4">
          <a href="#" className="hover:text-white transition-colors">תנאי שימוש</a>
          <a href="#" className="hover:text-white transition-colors">פרטיות</a>
          <a href="#" className="hover:text-white transition-colors">צרו קשר</a>
        </div>
        <p className="mt-4 text-xs text-gray-600">
          Powered by{" "}
          <span className="text-orange-400 font-medium">chatpod.ai</span>
        </p>
      </footer>
    </div>
  );
}
