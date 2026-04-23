"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const whyUsRef = useRef<HTMLDivElement>(null);
  const programsRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const clientsRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.registerPlugin(ScrollTrigger);

      const moveCursor = (e: MouseEvent) => {
        if (cursorRef.current) {
          gsap.to(cursorRef.current, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.3,
            ease: "power2.out",
          });
        }
      };

      window.addEventListener("mousemove", moveCursor);

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-tag", { y: 30, opacity: 0, duration: 0.8, delay: 0.3 })
        .from(".hero-title-word", { y: 60, opacity: 0, duration: 1, stagger: 0.1 }, "-=0.5")
        .from(".hero-desc", { y: 30, opacity: 0, duration: 0.8 }, "-=0.6")
        .from(".hero-btn", { y: 20, opacity: 0, duration: 0.6, stagger: 0.15 }, "-=0.4")
        .from(".hero-stat", { y: 30, opacity: 0, duration: 0.6, stagger: 0.1 }, "-=0.3")
        .from(".hero-photo", { x: 50, opacity: 0, duration: 1.2 }, "-=0.8")
        .from(".hero-badge", { scale: 0, opacity: 0, duration: 0.5, stagger: 0.1 }, "-=0.5");

      gsap.to(".hero-scroll", {
        y: 10,
        duration: 1,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      });

      gsap.utils.toArray<HTMLElement>(".reveal-up").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>(".reveal-scale").forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 0.8, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>(".stagger-card").forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            delay: i * 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      if (galleryRef.current) {
        const items = galleryRef.current.children;
        gsap.fromTo(items, { scale: 0.8, opacity: 0, borderRadius: "100%" }, {
          scale: 1,
          opacity: 1,
          borderRadius: "1rem",
          duration: 0.6,
          stagger: 0.08,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: galleryRef.current,
            start: "top 80%",
          },
        });
      }

      if (clientsRef.current) {
        const marqueeItems = clientsRef.current.querySelectorAll(".marquee-item");
        gsap.to(marqueeItems, {
          xPercent: -50,
          repeat: -1,
          duration: 20,
          ease: "none",
          modifiers: {
            xPercent: gsap.utils.unitize((x) => parseFloat(x) % 50 + "%"),
          },
        });
      }

      gsap.utils.toArray<HTMLElement>(".testimonial-card").forEach((el, i) => {
        gsap.fromTo(
          el,
          { x: i % 2 === 0 ? -30 : 30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      const hoverElements = document.querySelectorAll(".hover-lift");
      hoverElements.forEach((el) => {
        el.addEventListener("mouseenter", () => {
          gsap.to(el, { y: -8, duration: 0.3, ease: "power2.out" });
        });
        el.addEventListener("mouseleave", () => {
          gsap.to(el, { y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
        });
      });

      return () => {
        window.removeEventListener("mousemove", moveCursor);
      };
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={heroRef} className="flex flex-col min-h-screen">
      <div
        ref={cursorRef}
        className="fixed w-4 h-4 bg-white rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
      />

      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#1c1c1c]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-2 group">
            <span className="text-2xl font-extrabold tracking-tight text-white font-serif transition-transform duration-300 group-hover:scale-105">
              Enter<span className="gradient-text">Training</span>
            </span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            {["Program", "Galeri", "Klien", "Testimoni"].map((item, i) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="nav-link text-sm font-medium text-white/70 hover:text-white transition-all duration-300 relative"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <a
              href="#contact"
              className="btn-primary !py-3 !px-6 text-sm hover-lift"
            >
              Hubungi Kami
            </a>
          </div>
          <div className="md:hidden">
            <a href="#contact" className="btn-primary !py-2 !px-5 text-sm">
              Kontak
            </a>
          </div>
        </div>
      </nav>

      <section
        id="hero"
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{ background: "var(--gradient-dark)" }}
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-white/5 blur-3xl animate-pulse" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-white/5 blur-3xl animate-pulse delay-700" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-white/3 blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 grid lg:grid-cols-2 gap-12 items-center w-full">
          <div>
            <div className="hero-tag inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-white/20">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              <span className="text-sm text-white/90 font-medium">
                Entertainment + Training = EnterTraining
              </span>
            </div>

            <h1 className="font-serif text-5xl lg:text-7xl font-bold text-white leading-tight mb-6">
              {["Pelatihan yang ", "Menghibur, ", "Hasil yang ", "Luar Biasa"].map(
                (word, i) => (
                  <span
                    key={i}
                    className="hero-title-word inline-block mr-3 overflow-hidden"
                  >
                    <span className="inline-block">{word}</span>
                  </span>
                )
              )}
            </h1>

            <p className="hero-desc text-lg text-white/70 leading-relaxed mb-8 max-w-xl">
              Kami mengubah pelatihan konvensional menjadi pengalaman yang seru, interaktif, dan
              berkesan. Metode kami menggabungkan hiburan dengan pembelajaran
              sehingga setiap peserta terlibat aktif dan materi terserap secara maksimal.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <a
                href="#programs"
                className="hero-btn btn-primary hover-lift"
              >
                Lihat Program Kami
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
              <a href="#contact" className="hero-btn btn-secondary hover-lift">
                Konsultasi Gratis
              </a>
            </div>

            <div className="grid grid-cols-3 gap-6">
              {[
                { value: "500+", label: "Pelatihan Selesai" },
                { value: "50K+", label: "Peserta Terlatih" },
                { value: "98%", label: "Tingkat Kepuasan" },
              ].map((stat, i) => (
                <div key={i} className="hero-stat">
                  <div className="text-3xl lg:text-4xl font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/50 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-photo flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute inset-0 bg-white/10 rounded-3xl blur-2xl scale-105 animate-pulse" />

              <div className="relative bg-white/10 p-1 rounded-3xl border border-white/20">
                <div className="bg-[#2a2a2a] rounded-3xl overflow-hidden w-80 h-[450px] lg:w-96 lg:h-[520px] flex items-end justify-center">
                  <div className="w-full h-full flex flex-col items-center justify-center text-center p-8 bg-gradient-to-t from-[#1c1c1c] via-[#2a2a2a]/80 to-transparent">
                    <div className="w-32 h-32 rounded-full border-2 border-white/30 flex items-center justify-center mb-6 animate-pulse">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-16 h-16 text-white/60"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                        />
                      </svg>
                    </div>
                    <p className="text-white/40 text-sm mb-2">Foto Founder</p>
                    <h3 className="text-white text-xl font-bold">Nama Founder</h3>
                    <p className="text-white/60 text-sm font-medium mt-1">
                      Founder & Lead Trainer
                    </p>
                    <p className="text-white/50 text-xs mt-3 italic">
                      &ldquo;Belajar tidak harus membosankan. Dengan EnterTraining, setiap
                      sesi adalah pengalaman yang tak terlupakan.&rdquo;
                    </p>
                  </div>
                </div>
              </div>

              <div className="hero-badge absolute -top-4 -left-4 bg-white rounded-2xl shadow-xl px-4 py-3 hover-lift cursor-pointer">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🎤</span>
                  <div>
                    <div className="text-xs font-bold text-[#1c1c1c]">
                      15+ Tahun
                    </div>
                    <div className="text-xs text-gray">Pengalaman</div>
                  </div>
                </div>
              </div>

              <div className="hero-badge absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl px-4 py-3 hover-lift cursor-pointer">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🏆</span>
                  <div>
                    <div className="text-xs font-bold text-[#1c1c1c]">
                      Certified
                    </div>
                    <div className="text-xs text-gray">Master Trainer</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-6 h-6 text-white/40"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </section>

      <section className="py-24 bg-[#fafaf7]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 reveal-up">
            <span className="inline-block text-[#1c1c1c] font-semibold text-sm uppercase tracking-widest mb-3">
              Mengapa EnterTraining?
            </span>
            <h2 className="section-title text-[#1c1c1c]">
              Bukan Pelatihan <span className="gradient-text">Biasa</span>
            </h2>
            <p className="section-subtitle mt-4">
              Kami percaya bahwa pembelajaran terbaik terjadi ketika peserta
              merasa senang, terlibat, dan terinspirasi.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
                title: "Fun & Interaktif",
                desc: "Metode pelatihan dikemas dengan games, role-play, dan aktivitas seru.",
              },
              {
                icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
                title: "Materi Aplikatif",
                desc: "Setiap materi dirancang agar langsung bisa diterapkan di tempat kerja.",
              },
              {
                icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
                title: "Trainer Berpengalaman",
                desc: "Tim trainer kami praktisi berpengalaman dari berbagai industri.",
              },
              {
                icon: "M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z",
                title: "Terbukti & Terpercaya",
                desc: "Dipercaya oleh ratusan perusahaan di seluruh Indonesia.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="stagger-card card-hover bg-white rounded-2xl p-8 border border-gray-200 shadow-sm text-center group hover-lift"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-[#1c1c1c]/10 flex items-center justify-center group-hover:bg-[#1c1c1c] transition-colors duration-300">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-8 h-8 text-[#1c1c1c] group-hover:text-white transition-colors duration-300"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d={item.icon}
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-[#1c1c1c] mb-3">
                  {item.title}
                </h3>
                <p className="text-gray text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="programs" className="py-24 bg-[#f5f5f0]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 reveal-up">
            <span className="inline-block text-[#1c1c1c] font-semibold text-sm uppercase tracking-widest mb-3">
              Program Pelatihan
            </span>
            <h2 className="section-title text-[#1c1c1c]">
              Materi yang <span className="gradient-text">Menginspirasi</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Leadership & Managerial Excellence",
                badge: "BEST SELLER",
                desc: "Program pengembangan kepemimpinan dengan simulasi dan games seru.",
                items: [
                  "Situational Leadership",
                  "Decision Making",
                  "Coaching & Mentoring",
                ],
                color: "from-[#1c1c1c] to-[#2a2a2a]",
              },
              {
                title: "Team Building & Outbound",
                badge: "POPULER",
                desc: "Aktivitas outdoor dan indoor membangun kekompakan tim.",
                items: ["Fun Games", "Trust Building", "Strategic Collaboration"],
                color: "from-[#2a2a2a] to-[#3a3a3a]",
              },
              {
                title: "Communication & Public Speaking",
                badge: null,
                desc: "Tingkatkan kemampuan komunikasi dan presentasi.",
                items: ["Presentation Mastery", "Storytelling", "Interpersonal Skills"],
                color: "from-[#3a3a3a] to-[#4a4a4a]",
              },
              {
                title: "Service Excellence",
                badge: null,
                desc: "Program khusus hospitality dan perbankan.",
                items: ["Customer Experience", "Handling Complaints", "Service Mindset"],
                color: "from-gray-500 to-gray-600",
              },
              {
                title: "Motivational & Mindset Training",
                badge: null,
                desc: "Bangkitkan semangat dan ubah mindset!",
                items: ["Growth Mindset", "Stress Management", "Peak Performance"],
                color: "from-gray-600 to-gray-700",
              },
              {
                title: "Sales & Marketing Mastery",
                badge: null,
                desc: "Kuasai teknik penjualan modern.",
                items: ["Consultative Selling", "Negotiation", "Digital Marketing"],
                color: "from-gray-700 to-gray-800",
              },
            ].map((program, i) => (
              <div
                key={i}
                className="stagger-card card-hover bg-white rounded-3xl overflow-hidden shadow-sm group hover-lift"
              >
                <div
                  className={`h-48 bg-gradient-to-br ${program.color} flex items-center justify-center relative overflow-hidden`}
                >
                  <div className="absolute inset-0 bg-white/5 group-hover:bg-white/0 transition-colors" />
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-20 h-20 text-white/60"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                    />
                  </svg>
                </div>
                <div className="p-8">
                  {program.badge && (
                    <div className="inline-block bg-[#1c1c1c]/10 text-[#1c1c1c] text-xs font-bold px-3 py-1 rounded-full mb-4">
                      {program.badge}
                    </div>
                  )}
                  <h3 className="text-xl font-bold text-[#1c1c1c] mb-3">
                    {program.title}
                  </h3>
                  <p className="text-gray text-sm leading-relaxed mb-6">
                    {program.desc}
                  </p>
                  <ul className="space-y-2 text-sm text-gray">
                    {program.items.map((item, j) => (
                      <li key={j} className="flex items-center gap-2">
                        <svg
                          className="w-4 h-4 text-[#1c1c1c] flex-shrink-0"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16 reveal-up">
            <p className="text-gray mb-6">
              Butuh program disesuaikan dengan kebutuhan perusahaan Anda?
            </p>
            <a href="#contact" className="btn-primary hover-lift">
              Konsultasikan Kebutuhan Anda
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
          </div>
        </div>
      </section>

      <section id="gallery" className="py-24 bg-[#fafaf7]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 reveal-up">
            <span className="inline-block text-[#1c1c1c] font-semibold text-sm uppercase tracking-widest mb-3">
              Galeri Kegiatan
            </span>
            <h2 className="section-title text-[#1c1c1c]">
              Momen <span className="gradient-text">Seru</span> Bersama Kami
            </h2>
          </div>

          <div
            ref={galleryRef}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {[
              { title: "Team Building Seru", subtitle: "Outdoor Activity", color: "from-[#1c1c1c] to-[#3a3a3a]", span: "col-span-2 row-span-2" },
              { title: "Workshop Interaktif", subtitle: "", color: "from-[#2a2a2a] to-[#4a4a4a]", span: "" },
              { title: "Sesi Presentasi", subtitle: "", color: "from-[#3a3a3a] to-[#5a5a5a]", span: "" },
              { title: "Games & Ice Breaking", subtitle: "", color: "from-gray-500 to-gray-600", span: "" },
              { title: "Pelatihan Hotel & Villa", subtitle: "", color: "from-gray-600 to-gray-700", span: "" },
            ].map((item, i) => (
              <div
                key={i}
                className={`reveal-scale relative rounded-3xl overflow-hidden group cursor-pointer h-[200px] ${item.span} ${i === 0 ? "h-[300px] md:h-full" : ""}`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color}`} />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors z-10" />
                <div className="absolute inset-0 flex flex-col items-center justify-center z-20 text-white p-6">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-10 h-10 md:w-16 md:h-16 mb-2 md:mb-4 opacity-60"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <p className="text-sm md:text-lg font-bold">{item.title}</p>
                  {item.subtitle && (
                    <p className="text-xs md:text-sm text-white/60">
                      {item.subtitle}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="clients" className="py-24 bg-[#f5f5f0]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 reveal-up">
            <span className="inline-block text-[#1c1c1c] font-semibold text-sm uppercase tracking-widest mb-3">
              Klien Kami
            </span>
            <h2 className="section-title text-[#1c1c1c]">
              Dipercaya oleh <span className="gradient-text">Ratusan</span>{" "}
              Perusahaan
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              { icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4", title: "Perusahaan Domestik", desc: "BUMN & Swasta Nasional" },
              { icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z", title: "Perbankan", desc: "Bank Nasional & Daerah" },
              { icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6", title: "Hotel & Villa", desc: "Hospitality & Tourism" },
              { icon: "M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z", title: "Instansi Pemerintah", desc: "Kementerian & Pemda" },
            ].map((client, i) => (
              <div key={i} className="stagger-card bg-white rounded-2xl p-8 text-center shadow-sm hover-lift">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#1c1c1c]/10 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-8 h-8 text-[#1c1c1c]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d={client.icon}
                    />
                  </svg>
                </div>
                <h3 className="font-bold text-[#1c1c1c] text-lg mb-1">
                  {client.title}
                </h3>
                <p className="text-gray text-sm">{client.desc}</p>
              </div>
            ))}
          </div>

          <div
            ref={clientsRef}
            className="overflow-hidden rounded-2xl bg-white py-8 shadow-sm"
          >
            <div className="flex animate-marquee whitespace-nowrap">
              {[
                "Bank BRI",
                "Bank Mandiri",
                "Bank BNI",
                "Bank BCA",
                "Pertamina",
                "Telkom Indonesia",
                "PLN",
                "Garuda Indonesia",
                "Hotel Ayana",
                "The Mulia",
                "Alila Hotels",
                "Kemenparekraf",
                "Kemenkes RI",
                "Pemda Bali",
                "Bank BRI",
                "Bank Mandiri",
                "Bank BNI",
                "Bank BCA",
                "Pertamina",
                "Telkom Indonesia",
                "PLN",
                "Garuda Indonesia",
                "Hotel Ayana",
                "The Mulia",
              ].map((client, i) => (
                <div
                  key={i}
                  className="marquee-item inline-flex items-center justify-center mx-8 px-6 py-3 bg-gray-100 rounded-xl min-w-[160px]"
                >
                  <span className="text-sm font-semibold text-gray whitespace-nowrap">
                    {client}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="testimonials"
        className="py-24 relative overflow-hidden"
        style={{ background: "var(--gradient-dark)" }}
      >
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-white/5 blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 reveal-up">
            <span className="inline-block text-white/70 font-semibold text-sm uppercase tracking-widest mb-3">
              Testimoni
            </span>
            <h2 className="section-title text-white">
              Apa Kata <span className="gradient-text">Mereka</span>?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                text: "Pelatihan yang luar biasa! Seluruh karyawan kami sangat antusias dan tidak ada yang mengantuk. Materi disampaikan dengan cara yang sangat menghibur tapi tetap berbobot.",
                name: "Ahmad Suryadi",
                role: "HR Director - Bank Nasional",
                initials: "AS",
              },
              {
                text: "EnterTraining berhasil mengubah suasana pelatihan yang biasanya kaku menjadi sangat hidup. Staff hotel kami jadi lebih percaya diri dalam melayani tamu.",
                name: "Diana Putri",
                role: "GM - Luxury Resort & Villa",
                initials: "DP",
              },
              {
                text: "Kami sudah bekerja sama dengan EnterTraining untuk pelatihan ASN selama 3 tahun. Metode yang digunakan sangat efektif.",
                name: "Budi Wicaksono",
                role: "Kepala Diklat - Instansi Pemerintah",
                initials: "BW",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="testimonial-card glass rounded-3xl p-8 hover-lift"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      className="w-5 h-5 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-white/70 text-sm leading-relaxed mb-6 italic">
                  &ldquo;{item.text}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white font-bold">
                    {item.initials}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">
                      {item.name}
                    </div>
                    <div className="text-white/40 text-xs">{item.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#fafaf7]">
        <div className="max-w-4xl mx-auto px-6 text-center reveal-up">
          <h2 className="section-title text-[#1c1c1c] mb-6">
            Siap Membuat Pelatihan yang{" "}
            <span className="gradient-text">Tak Terlupakan</span>?
          </h2>
          <p className="section-subtitle mb-10">
            Jadwalkan konsultasi gratis dengan tim kami.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#contact" className="btn-primary text-lg hover-lift">
              Mulai Konsultasi Gratis
            </a>
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full font-semibold transition-all hover:-translate-y-0.5 shadow-lg shadow-green-600/20 hover-lift"
            >
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 bg-[#f5f5f0]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="reveal-up">
              <span className="inline-block text-[#1c1c1c] font-semibold text-sm uppercase tracking-widest mb-3">
                Hubungi Kami
              </span>
              <h2 className="section-title text-[#1c1c1c] mb-6">
                Mari <span className="gradient-text">Berdiskusi</span>
              </h2>
              <p className="text-gray leading-relaxed mb-10">
                Ceritakan kebutuhan pelatihan Anda dan kami akan merancang
                program yang tepat. Konsultasi awal gratis, tanpa komitmen.
              </p>

              <div className="space-y-6">
                {[
                  {
                    icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z",
                    title: "Kantor Pusat",
                    text: "Jl. Sunset Road No. 88, Seminyak, Bali 80361",
                  },
                  {
                    icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
                    title: "Telepon & WhatsApp",
                    text: "+62 812-3456-7890",
                  },
                  {
                    icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
                    title: "Email",
                    text: "info@entertraining.co.id",
                  },
                  {
                    icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
                    title: "Jam Operasional",
                    text: "Senin - Jumat: 08.00 - 17.00 WITA",
                  },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 hover-lift">
                    <div className="w-12 h-12 rounded-2xl bg-[#1c1c1c]/10 flex items-center justify-center flex-shrink-0">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-6 h-6 text-[#1c1c1c]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d={item.icon}
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-[#1c1c1c] mb-1">
                        {item.title}
                      </h4>
                      <p className="text-gray text-sm">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal-up bg-white rounded-3xl p-8 lg:p-10 shadow-sm hover-lift">
              <h3 className="text-xl font-bold text-[#1c1c1c] mb-6">
                Kirim Pesan
              </h3>
              <form className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-[#1c1c1c] mb-2">
                      Nama Lengkap
                    </label>
                    <input
                      type="text"
                      placeholder="Nama Anda"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-[#1c1c1c] text-sm focus:outline-none focus:ring-2 focus:ring-[#1c1c1c]/20 focus:border-[#1c1c1c] transition-colors hover-lift"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1c1c1c] mb-2">
                      Perusahaan
                    </label>
                    <input
                      type="text"
                      placeholder="Nama Perusahaan"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-[#1c1c1c] text-sm focus:outline-none focus:ring-2 focus:ring-[#1c1c1c]/20 focus:border-[#1c1c1c] transition-colors hover-lift"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-[#1c1c1c] mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="email@perusahaan.com"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-[#1c1c1c] text-sm focus:outline-none focus:ring-2 focus:ring-[#1c1c1c]/20 focus:border-[#1c1c1c] transition-colors hover-lift"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#1c1c1c] mb-2">
                      No. Telepon
                    </label>
                    <input
                      type="tel"
                      placeholder="+62 xxx-xxxx-xxxx"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-[#1c1c1c] text-sm focus:outline-none focus:ring-2 focus:ring-[#1c1c1c]/20 focus:border-[#1c1c1c] transition-colors hover-lift"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1c1c1c] mb-2">
                    Program yang Diminati
                  </label>
                  <select className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-[#1c1c1c] text-sm focus:outline-none focus:ring-2 focus:ring-[#1c1c1c]/20 focus:border-[#1c1c1c] transition-colors">
                    <option value="">Pilih Program</option>
                    <option value="leadership">
                      Leadership & Managerial Excellence
                    </option>
                    <option value="teambuilding">Team Building & Outbound</option>
                    <option value="communication">
                      Communication & Public Speaking
                    </option>
                    <option value="service">Service Excellence</option>
                    <option value="motivation">
                      Motivational & Mindset Training
                    </option>
                    <option value="sales">Sales & Marketing Mastery</option>
                    <option value="custom">Program Custom / Lainnya</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1c1c1c] mb-2">
                    Pesan
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Ceritakan kebutuhan pelatihan Anda..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-[#1c1c1c] text-sm focus:outline-none focus:ring-2 focus:ring-[#1c1c1c]/20 focus:border-[#1c1c1c] transition-colors resize-none hover-lift"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full justify-center text-center hover-lift"
                >
                  Kirim Pesan
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                    />
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#1c1c1c] text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div className="lg:col-span-2">
              <h3 className="text-2xl font-extrabold font-serif mb-4 hover-lift">
                Enter<span className="gradient-text">Training</span>
              </h3>
              <p className="text-white/60 text-sm leading-relaxed max-w-md mb-6">
                Konsultan pelatihan yang menggabungkan Entertainment dan Training.
                Kami mengubah setiap sesi pelatihan menjadi pengalaman yang seru,
                interaktif, dan berkesan bagi seluruh peserta.
              </p>
              <div className="flex gap-4">
                {["facebook", "instagram", "linkedin", "youtube"].map((social, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white hover:text-[#1c1c1c] transition-colors hover-lift"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.09-.843 2.028-1.86 2.47-2.804-1.03.775-2.173 1.337-3.59 1.64-.868-.313-1.82-.48-2.82-.48-2.14 0-3.89 1.74-3.89 3.88 0 .3.034.59.103.877-3.22-.156-6.08-1.7-7.98-4.04-.33.57-.52 1.16-.52 1.83 0 1.34.68 2.53 1.72 3.22-.63-.02-1.23-.2-1.75-.49v.03c0 1.88 1.34 3.44 3.12 3.79-.32.09-.66.14-1.01.14-.25 0-.49-.02-.72-.07.49 1.53 1.91 2.65 3.6 2.68-1.33 1.04-3.01 1.66-4.83 1.66-.31 0-.62-.02-.92-.06 1.71 1.1 3.74 1.74 5.92 1.74 7.11 0 11.0-5.89 11.0-11.0v-.49c0-.8-.07-1.57-.2-2.33z" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Program</h4>
              <ul className="space-y-3">
                {[
                  "Leadership Training",
                  "Team Building",
                  "Communication Skills",
                  "Service Excellence",
                  "Motivational Training",
                  "Sales Mastery",
                ].map((item, i) => (
                  <li key={i}>
                    <a
                      href="#programs"
                      className="text-white/60 text-sm hover:text-white transition-colors hover-lift"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4">Perusahaan</h4>
              <ul className="space-y-3">
                {[
                  "Tentang Kami",
                  "Galeri",
                  "Klien",
                  "Testimoni",
                  "Hubungi Kami",
                ].map((item, i) => (
                  <li key={i}>
                    <a
                      href={`#${item.toLowerCase().replace(" ", "")}`}
                      className="text-white/60 text-sm hover:text-white transition-colors hover-lift"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm">
              &copy; 2024 EnterTraining. All rights reserved.
            </p>
            <p className="text-white/40 text-sm">
              Entertainment + Training ={" "}
              <span className="text-white font-semibold">EnterTraining</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}