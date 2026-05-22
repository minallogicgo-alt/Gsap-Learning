import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import pinkBg from "../assets/6802fc54afb8dcd46830bebd_pinkish.avif";

const nightSkyStars = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900">
  <defs>
    <radialGradient id="glow" cx="50%" cy="45%" r="70%">
      <stop offset="0%" stop-color="#20355f"/>
      <stop offset="45%" stop-color="#0b1830"/>
      <stop offset="100%" stop-color="#020711"/>
    </radialGradient>
    <filter id="soft">
      <feGaussianBlur stdDeviation="0.35"/>
    </filter>
  </defs>
  <rect width="1600" height="900" fill="url(#glow)"/>
  <g fill="#ffffff" filter="url(#soft)">
    <circle cx="80" cy="70" r="1.7"/><circle cx="180" cy="210" r="1.2"/>
    <circle cx="310" cy="95" r="2.2"/><circle cx="470" cy="180" r="1.4"/>
    <circle cx="620" cy="70" r="1.8"/><circle cx="760" cy="240" r="1.1"/>
    <circle cx="890" cy="120" r="2.4"/><circle cx="1030" cy="210" r="1.2"/>
    <circle cx="1180" cy="86" r="1.9"/><circle cx="1350" cy="170" r="1.3"/>
    <circle cx="1490" cy="78" r="2.1"/><circle cx="1550" cy="310" r="1.2"/>
    <circle cx="130" cy="420" r="1.5"/><circle cx="260" cy="560" r="2.3"/>
    <circle cx="390" cy="360" r="1.1"/><circle cx="520" cy="520" r="1.8"/>
    <circle cx="690" cy="410" r="1.2"/><circle cx="830" cy="570" r="2.1"/>
    <circle cx="970" cy="390" r="1.4"/><circle cx="1110" cy="540" r="1.9"/>
    <circle cx="1260" cy="430" r="1.1"/><circle cx="1410" cy="610" r="2.2"/>
    <circle cx="1510" cy="480" r="1.4"/><circle cx="90" cy="760" r="2"/>
    <circle cx="230" cy="830" r="1.2"/><circle cx="430" cy="720" r="1.7"/>
    <circle cx="610" cy="810" r="1.3"/><circle cx="780" cy="700" r="2.2"/>
    <circle cx="940" cy="790" r="1.1"/><circle cx="1120" cy="700" r="1.8"/>
    <circle cx="1290" cy="820" r="1.4"/><circle cx="1480" cy="735" r="2.1"/>
  </g>
  <g stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" opacity="0.8">
    <path d="M250 145h18M259 136v18"/>
    <path d="M1045 110h20M1055 100v20"/>
    <path d="M1390 360h16M1398 352v16"/>
    <path d="M575 650h18M584 641v18"/>
  </g>
</svg>
`)}`;

function StartupAnimation() {
  const overlayRef = useRef(null);
  const starImageRef = useRef(null);
  const svgRef = useRef(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let hideTimer;

    const ctx = gsap.context(() => {
      gsap.set(svgRef.current, { opacity: 1 });
      gsap.fromTo(
        starImageRef.current,
        { opacity: 0, scale: 1.04 },
        { opacity: 1, scale: 1, duration: 1.2, ease: "power2.out" }
      );
      gsap.to(starImageRef.current, {
        scale: 1.08,
        duration: 5.6,
        ease: "none",
      });

      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.5 });

      tl.fromTo(
        ".group1",
        { scale: 0.1, transformOrigin: "124 124" },
        { duration: 0.35, scale: 1, ease: "expo.inOut" }
      )
        .to(".group1", { duration: 1.2, rotate: 15, ease: "none" }, 0.1)
        .to(
          ".group1 image",
          {
            scale: (i) => [0.4, 0.2, 0.3][i],
            x: (i) => [0, 135, 100][i],
            y: (i) => [90, 24, 124][i],
            ease: "back",
          },
          0.4
        )
        .to(".group1 image", { duration: 0.01, opacity: 0, stagger: 0.06 }, 1.1)
        .to("#intro_g2_mask circle", { duration: 0.4, attr: { r: "124" }, ease: "circ" }, 1.3)
        .fromTo(
          ".group2",
          { scale: 1, transformOrigin: "124 124" },
          { duration: 1.5, scale: 0.9, ease: "none" },
          1.3
        )
        .to(
          "#intro_g2_mask circle",
          { duration: 0.3, attr: { cx: (i) => ["+=248", "-=248"][i] }, ease: "sine.in" },
          2.45
        )
        .fromTo(
          ".group3",
          { transformOrigin: "124 124", rotate: -90 },
          { duration: 0.9, rotate: 0, ease: "expo" },
          2.6
        )
        .fromTo(
          "#intro_g3_mask rect",
          {
            transformOrigin: (i) => ["0 124", "124 0", "124 124", "248 124"][i],
            scale: 0,
          },
          { duration: 0.4, scale: 1, ease: "expo", stagger: -0.03 },
          2.6
        )
        .to(".group3", { duration: 0.01, scale: 0 }, 3.7)
        .from(".group4 image", { duration: 0.01, opacity: 0 }, 3.8)
        .fromTo(
          ".group4",
          { transformOrigin: "83 124", rotate: 15, scale: 0.2 },
          { duration: 0.5, rotate: 0, scale: 0.85, ease: "bounce" },
          3.8
        )
        .to(".group4 image", { duration: 0.01, opacity: 0 }, 4.7)
        .fromTo(
          "#intro_g5_mask path",
          { transformOrigin: "124 124", scale: 0 },
          { duration: 0.8, scale: 1, ease: "expo" },
          4.7
        )
        .fromTo(
          "#intro_g5_mask circle",
          { transformOrigin: "83 0", scale: 0 },
          { scale: 1, ease: "expo" },
          4.7
        );

      hideTimer = window.setTimeout(() => {
        tl.pause();

        gsap.to(overlayRef.current, {
          opacity: 0,
          duration: 0.6,
          ease: "power2.inOut",
          onComplete: () => setIsVisible(false),
        });
      }, 5600);
    }, overlayRef);

    return () => {
      window.clearTimeout(hideTimer);
      ctx.revert();
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#020711]"
    >
      <img
        ref={starImageRef}
        src={nightSkyStars}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[#020711]/20" />
      <svg
        ref={svgRef}
        id="intro-svg-stage"
        aria-hidden="true"
        className="relative z-10 h-[248px] w-[248px] opacity-0 drop-shadow-[0_24px_60px_rgba(255,255,255,0.24)] sm:h-[320px] sm:w-[320px]"
        viewBox="0 0 248 248"
      >
        <defs>
          <clipPath id="intro_g2_mask">
            <circle cx="0" cy="124" r="0" />
            <circle cx="248" cy="124" r="0" />
          </clipPath>
          <clipPath id="intro_g3_mask">
            <rect x="0" y="0" width="124" height="124" />
            <rect x="124" y="0" width="124" height="124" />
            <rect x="0" y="124" width="124" height="124" />
            <rect x="124" y="124" width="124" height="124" />
          </clipPath>
          <clipPath id="intro_g5_mask">
            <path d="M124 8c36 0 62 24 62 57 0 25-15 42-34 58l-28 24-28-24c-19-16-34-33-34-58 0-33 26-57 62-57Z" />
            <circle cx="124" cy="177" r="44" />
          </clipPath>
        </defs>

        <g className="group1">
          <image href={pinkBg} x="38" y="38" width="172" height="172" />
          <image href={pinkBg} x="55" y="55" width="138" height="138" />
          <image href={pinkBg} x="70" y="70" width="108" height="108" />
        </g>

        <g className="group2" clipPath="url(#intro_g2_mask)">
          <rect width="248" height="248" fill="#17313b" />
          <image href={pinkBg} width="248" height="248" opacity="0.75" />
        </g>

        <g className="group3" clipPath="url(#intro_g3_mask)">
          <rect width="248" height="248" fill="#17313b" />
          <circle cx="124" cy="124" r="72" fill="#f6f2ee" opacity="0.9" />
          <circle cx="124" cy="124" r="38" fill="#17313b" />
        </g>

        <g className="group4">
          <image href={pinkBg} x="30" y="30" width="188" height="188" />
          <path
            d="M45 130c28-44 82-75 158-53-26 67-87 103-158 53Z"
            fill="#17313b"
            opacity="0.92"
          />
        </g>

        <g className="group5" clipPath="url(#intro_g5_mask)">
          <rect width="248" height="248" fill="#17313b" />
          <image href={pinkBg} width="248" height="248" opacity="0.8" />
        </g>
      </svg>
    </div>
  );
}

export default StartupAnimation;
