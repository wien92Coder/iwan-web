"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useGsapInit() {
  useEffect(() => {
    ScrollTrigger.refresh();
  }, []);
}

export function HeroAnimations() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-tag", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.3,
      })
        .from(".hero-title span", {
          y: 60,
          opacity: 0,
          duration: 1,
          stagger: 0.15,
        }, "-=0.5")
        .from(".hero-desc", {
          y: 30,
          opacity: 0,
          duration: 0.8,
        }, "-=0.6")
        .from(".hero-buttons a", {
          y: 20,
          opacity: 0,
          duration: 0.6,
          stagger: 0.15,
        }, "-=0.4")
        .from(".hero-stat-item", {
          y: 30,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
        }, "-=0.3")
        .from(".hero-photo-wrap", {
          x: 50,
          opacity: 0,
          duration: 1.2,
        }, "-=0.8")
        .from(".hero-badge-1", {
          scale: 0,
          opacity: 0,
          duration: 0.5,
        }, "-=0.6")
        .from(".hero-badge-2", {
          scale: 0,
          opacity: 0,
          duration: 0.5,
        }, "-=0.5");

      gsap.to(".hero-scroll", {
        y: 10,
        duration: 1,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return { containerRef, titleRef, photoRef, statsRef };
}

export function SectionReveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function CardsReveal({
  children,
  className,
  stagger = 0.1,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current?.children
          ? Array.from(ref.current.children)
          : [],
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [stagger]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function GalleryReveal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = ref.current?.children;
      if (items) {
        gsap.fromTo(items, {
          scale: 0.8,
          opacity: 0,
          borderRadius: "100%",
        }, {
          scale: 1,
          opacity: 1,
          borderRadius: "1rem",
          duration: 0.8,
          stagger: 0.1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      }
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {null}
    </div>
  );
}

export function MarqueeAnimations({ direction = "left" }: { direction?: "left" | "right" }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const xPercent = direction === "left" ? -50 : 50;
      gsap.to(ref.current, {
        xPercent,
        repeat: -1,
        duration: 30,
        ease: "none",
        modifiers: {
          xPercent: gsap.utils.unitize((x) => parseFloat(x) % 50 + "%"),
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [direction]);

  return ref;
}

export function TextReveal({ text }: { text: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = text.split(" ");
      if (ref.current) {
        ref.current.innerHTML = words
          .map(
            (word, i) =>
              `<span class="inline-block overflow-hidden mr-[0.25em]"><span class="inline-block gsap-text-word">${word}</span></span>`
          )
          .join("");

        gsap.from(".gsap-text-word", {
          y: 40,
          opacity: 0,
          duration: 0.6,
          stagger: 0.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      }
    }, ref);

    return () => ctx.revert();
  }, [text]);

  return (
    <h2 ref={ref} className="section-title">
      {null}
    </h2>
  );
}

export function ImageParallax({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(ref.current, {
        yPercent: -20,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className={className}>
      <img src={src} alt={alt} className="w-full h-full object-cover" />
    </div>
  );
}

export function PinSection({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: ref.current,
        start: "top top",
        end: "+=100%",
        pin: true,
        scrub: 1,
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function ContinuousScroll({
  children,
  direction = "left",
}: {
  children: React.ReactNode;
  direction?: "left" | "right";
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const x = direction === "left" ? "-25%" : "25%";
      gsap.to(ref.current, {
        x,
        repeat: -1,
        duration: 20,
        ease: "none",
        modifiers: {
          x: gsap.utils.unitize((x) => {
            const val = parseFloat(x);
            return (val % 25) + "%";
          }),
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [direction]);

  return (
    <div ref={ref} className="flex whitespace-nowrap">
      {children}
      {children}
    </div>
  );
}

export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cursor = ref.current;
      if (!cursor) return;

      const move = (e: MouseEvent) => {
        gsap.to(cursor, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.3,
          ease: "power2.out",
        });
      };

      window.addEventListener("mousemove", move);

      return () => {
        window.removeEventListener("mousemove", move);
      };
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={ref}
      className="fixed pointer-events-none z-[9999] w-80 h-80 rounded-full bg-[#1c1c1c]/5 blur-3xl -translate-x-1/2 -translate-y-1/2"
    />
  );
}

export function MagneticButton({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const btn = ref.current;
    if (!btn) return;

    const ctx = gsap.context(() => {
      const move = (e: MouseEvent) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(btn, {
          x: x * 0.3,
          y: y * 0.3,
          duration: 0.3,
          ease: "power2.out",
        });
      };

      const leave = () => {
        gsap.to(btn, {
          x: 0,
          y: 0,
          duration: 0.5,
          ease: "elastic.out(1, 0.3)",
        });
      };

      btn.addEventListener("mousemove", move);
      btn.addEventListener("mouseleave", leave);

      return () => {
        btn.removeEventListener("mousemove", move);
        btn.removeEventListener("mouseleave", leave);
      };
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <a ref={ref} className={className}>
      {children}
    </a>
  );
}

export function AnimatedCounter({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: value,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
        onUpdate: () => {
          if (ref.current) {
            ref.current.textContent = Math.round(obj.val).toLocaleString() + suffix;
          }
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [value, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}