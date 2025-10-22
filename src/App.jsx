import React from "react";

// Riyadh Season – Luxury Tourism UI (React + Tailwind)
// Drop into Vite project at src/App.jsx. Requires Tailwind set up.
// Sections: Navbar, Hero, Experiences, Hotels & Offers, Dining, Tickets & Events, Map, Footer

const Container = ({ children, className = "" }) => (
  <div className={`max-w-7xl mx-auto px-4 ${className}`}>{children}</div>
);

const SectionTitle = ({ title, subtitle }) => (
  <div className="mb-8 text-center">
    <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{title}</h2>
    {subtitle && (
      <p className="text-gray-500 mt-2 max-w-2xl mx-auto text-sm md:text-base">{subtitle}</p>
    )}
  </div>
);

const Badge = ({ children }) => (
  <span className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium bg-white/60 backdrop-blur border-white/50 shadow-sm">
    {children}
  </span>
);

const NavBar = () => (
  <header className="sticky top-0 z-50 border-b bg-white/70 backdrop-blur">
    <Container className="py-3 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-9 h-9 rounded-2xl bg-black text-white grid place-items-center text-sm font-bold">RS</div>
        <div className="font-semibold">Riyadh Season</div>
      </div>
      <nav className="hidden md:flex items-center gap-6 text-sm text-gray-700">
        <a href="#experiences" className="hover:text-black">التجارب</a>
        <a href="#hotels" className="hover:text-black">الفنادق</a>
        <a href="#dining" className="hover:text-black">المطاعم</a>
        <a href="#tickets" className="hover:text-black">التذاكر</a>
        <a href="#map" className="hover:text-black">الخريطة</a>
      </nav>
      <div className="flex items-center gap-2">
        <button className="hidden md:inline-flex px-4 py-2 rounded-xl text-sm bg-black text-white hover:opacity-90">احجز الآن</button>
        <button className="md:hidden px-3 py-2 rounded-xl border text-sm">القائمة</button>
      </div>
    </Container>
  </header>
);

const Hero = () => (
  <section className="relative">
    <div
      className="h-[72vh] w-full bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1400&auto=format&fit=crop')",
      }}
    >
      <div className="h-full w-full bg-gradient-to-t from-black/60 via-black/20 to-transparent">
        <Container className="h-full flex items-end pb-12">
          <div className="text-white max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <Badge>موسم الرياض</Badge>
              <Badge>2025</Badge>
              <Badge>تجارب فاخرة</Badge>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight">
              اكتشف رفاهية الرياض
              <span className="block text-white/90 text-xl md:text-2xl mt-2 font-normal">رحلات، فنادق 5 نجوم، مطاعم عالمية، وفعاليات لا تُنسى</span>
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button className="px-5 py-3 rounded-2xl bg-white text-black text-sm font-semibold hover:bg-white/90">استكشف التجارب</button>
              <button className="px-5 py-3 rounded-2xl border border-white/70 text-white text-sm hover:bg-white/10">احجز فندقًا</button>
            </div>
          </div>
        </Container>
      </div>
    </div>
    <Container className="-mt-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { t: "خدمة كونسيرج 24/7", d: "مساعد شخصي لتنظيم رحلتك بدقة" },
          { t: "نقل فاخر", d: "ليموزين وسائق خاص لجميع تنقلاتك" },
          { t: "دخول VIP", d: "ممرات سريعة وتجارب خاصة بالضيوف" },
        ].map((i) => (
          <div key={i.t} className="bg-white rounded-2xl shadow p-5">
            <div className="text-sm font-semibold">{i.t}</div>
            <div className="text-gray-500 text-sm mt-1">{i.d}</div>
          </div>
        ))}
      </div>
    </Container>
  </section>
);

const Card = ({ img, title, desc, meta, action = "اكتشف" }) => (
  <div className="group bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden">
    <div className="aspect-[16/10] w-full bg-gray-100 overflow-hidden">
      <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition" />
    </div>
    <div className="p-4">
      <div className="text-sm text-gray-500 mb-1">{meta}</div>
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm text-gray-600 mt-1 line-clamp-2">{desc}</p>
      <button className="mt-3 px-4 py-2 rounded-xl border text-sm hover:bg-gray-50">{action}</button>
    </div>
  </div>
);

const Experiences = () => {
  const data = [
    {
      img: "https://images.unsplash.com/photo-1520637836862-4d197d17c93a?q=80&w=1200&auto=format&fit=crop",
      title: "جولات تراثية خاصة",
      desc: "اكتشف قلب الرياض القديم مع مرشد خاص وزيارات حصرية.",
      meta: "ثقافة وتراث",
    },
    {
      img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1200&auto=format&fit=crop",
      title: "مغامرات الصحراء الفاخرة",
      desc: "تجربة سفاري عند الغروب مع عشاء ساحر تحت النجوم.",
      meta: "مغامرات",
    },
    {
      img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop",
      title: "تسوق راقٍ برفقة خبير",
      desc: "جولة بوتيكات فاخرة مع مستشار أزياء وخدمة توصيل.",
      meta: "تسوّق",
    },
  ];
  return (
    <section id="experiences" className="py-16">
      <Container>
        <SectionTitle title="التجارب السياحية" subtitle="اختر تجربتك الفاخرة ضمن عروض موسم الرياض" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.map((c) => (
            <Card key={c.title} {...c} />
          ))}
        </div>
      </Container>
    </section>
  );
};

const Hotels = () => {
  const data = [
    {
      img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop",
      title: "جناح رئاسي – 5 نجوم",
      desc: "إقامة مترفة مع إطلالة بانورامية وخدمة كونسيرج.",
      meta: "خصم موسمي 20%",
      action: "احجز الآن",
    },
    {
      img: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=1200&auto=format&fit=crop",
      title: "باقة سبا ورفاهية",
      desc: "جلسات سبا، إفطار فاخر، وترقية مجانية للغرفة.",
      meta: "عرض حصري",
      action: "تفاصيل العرض",
    },
    {
      img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200&auto=format&fit=crop",
      title: "فندق في قلب الفعاليات",
      desc: "خطوات إلى مناطق الفعاليات، نقل مجاني للتذاكر.",
      meta: "موقع متميز",
      action: "احجز مبكرًا",
    },
  ];
  return (
    <section id="hotels" className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <Container>
        <SectionTitle title="الفنادق والعروض" subtitle="إقامات فاخرة وعروض مصممة لموسم الرياض" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.map((c) => (
            <Card key={c.title} {...c} />
          ))}
        </div>
      </Container>
    </section>
  );
};

const Dining = () => {
  const data = [
    {
      img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop",
      title: "مطاعم راقية",
      desc: "قوائم تذوّق بإشراف طهاة عالميين وإطلالات ساحرة.",
      meta: "حجوزات أونلاين",
    },
    {
      img: "https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=1200&auto=format&fit=crop",
      title: "تجارب شيف خاص",
      desc: "قائمة مُخصّصة داخل جناح الفندق أو موقع خاص.",
      meta: "VIP",
    },
    {
      img: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1200&auto=format&fit=crop",
      title: "كافيهات بإطلالة",
      desc: "جلسات عصرية ومشروبات مبتكرة في مواقع مميزة.",
      meta: "ترفيه",
    },
  ];
  return (
    <section id="dining" className="py-16">
      <Container>
        <SectionTitle title="المطاعم والمقاهي" subtitle="خيارات فاخرة تلائم جميع الأذواق" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.map((c) => (
            <Card key={c.title} {...c} />
          ))}
        </div>
      </Container>
    </section>
  );
};

const Tickets = () => {
  const data = [
    {
      img: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1200&auto=format&fit=crop",
      title: "حفلات موسيقية",
      desc: "مقاعد مميزة وخيارات VIP للدخول السريع.",
      meta: "فعاليات",
      action: "احجز تذكرتك",
    },
    {
      img: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=1200&auto=format&fit=crop",
      title: "عروض مسرحية وفنية",
      desc: "تجارب فنية عالمية ضمن موسم الرياض.",
      meta: "فن وثقافة",
      action: "اكتشف العروض",
    },
    {
      img: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1200&auto=format&fit=crop",
      title: "فعاليات للعائلات",
      desc: "تجارب ترفيهية تناسب جميع الأعمار.",
      meta: "عائلات",
      action: "عرض المواعيد",
    },
  ];
  return (
    <section id="tickets" className="py-16 bg-gradient-to-b from-white to-gray-50">
      <Container>
        <SectionTitle title="التذاكر والفعاليات" subtitle="اختر مقعدك واستمتع بتجربة لا تُنسى" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.map((c) => (
            <Card key={c.title} {...c} />
          ))}
        </div>
      </Container>
    </section>
  );
};

const MapSection = () => (
  <section id="map" className="py-16">
    <Container>
      <SectionTitle title="خريطة الرياض" subtitle="اكتشف مواقع الفعاليات والمطاعم والفنادق" />
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        {/* Map placeholder – replace with real map (Leaflet/Google Maps) */}
        <iframe
          title="Riyadh Map"
          className="w-full h-[360px]"
          src="https://www.openstreetmap.org/export/embed.html?bbox=46.53%2C24.55%2C47.1%2C25.1&layer=mapnik"
        />
        <div className="p-4 text-sm text-gray-600">
          استخدم التكبير للتنقل بين مناطق موسم الرياض الرئيسية.
        </div>
      </div>
    </Container>
  </section>
);

const Footer = () => (
  <footer className="border-t bg-white">
    <Container className="py-8 grid md:grid-cols-3 gap-6 text-sm">
      <div>
        <div className="font-semibold mb-2">Riyadh Season</div>
        <p className="text-gray-500">تجارب فاخرة، إقامة مميزة، ومطاعم عالمية طوال الموسم.</p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <div className="font-semibold mb-2">اكتشف</div>
          <ul className="space-y-2 text-gray-600">
            <li><a href="#experiences" className="hover:text-black">التجارب</a></li>
            <li><a href="#hotels" className="hover:text-black">الفنادق</a></li>
            <li><a href="#dining" className="hover:text-black">المطاعم</a></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-2">المساعدة</div>
          <ul className="space-y-2 text-gray-600">
            <li>الأسئلة الشائعة</li>
            <li>الدعم والكونسيرج</li>
            <li>الشروط والأحكام</li>
          </ul>
        </div>
      </div>
      <div className="flex items-center md:justify-end gap-3">
        <button className="px-4 py-2 rounded-xl border text-sm">تواصل معنا</button>
        <button className="px-4 py-2 rounded-xl bg-black text-white text-sm">احجز الآن</button>
      </div>
    </Container>
    <div className="text-xs text-center text-gray-400 py-4">© 2025 Riyadh Season. All rights reserved.</div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <NavBar />
      <Hero />
      <Experiences />
      <Hotels />
      <Dining />
      <Tickets />
      <MapSection />
      <Footer />
    </div>
  );
}
