import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import beachImg from "../assets/6802ffee889d0124b11eae39_beach.jpeg";
import handsImg from "../assets/6802ffee6eb903adc094bebc_hands.jpeg";
import mainImg from "../assets/6802ffe302807dde3a379dd0_main.jpeg";
import nurseImg from "../assets/6802ffe149a2a4778ecfa085_nurse-p-500.jpeg";
import packingImg from "../assets/6802ffe3de878931a9ff5279_19770a54b0777584a4ccad223ba87a44_packing.avif";
import womenImg from "../assets/6802ffdfb0c5bfcf76c27549_6537043b66a7bf3913dd28a02a0c43df_women.avif";
import volunteerImg from "../assets/6814e9b77d6ed66d66f862f7_vorunteer.jpeg";

gsap.registerPlugin(ScrollTrigger);

function HandHeartIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-[0.9em] w-[0.9em] shrink-0"
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="4"
    >
      <path d="M18 34c6-5 12-6 20-2l7 4c3 2 3 6 0 8l-7 4c-4 2-9 2-13 0l-11-5" />
      <path d="M4 43h10l9 7c5 4 12 5 18 2l15-8" />
      <path d="M31 20c-5-5-13-2-13 5 0 8 13 14 13 14s13-6 13-14c0-7-8-10-13-5Z" />
    </svg>
  );
}

function Vision() {
  const sectionRef = useRef(null);
  const galleryRef = useRef(null);
  const trackRef = useRef(null);
  const fullImageRef = useRef(null);
  const captionRef = useRef(null);
  const marqueeItems = ["Inspire", "Take Action", "Empower", "Take Action", "Inspire"];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const gallery = galleryRef.current;
      const featureCard = gallery.querySelector(".vision-feature-card");
      const sideCards = gsap.utils.toArray(".vision-side-card");

      gsap.set(fullImageRef.current, { autoAlpha: 0, scale: 0.72 });
      gsap.set(captionRef.current, { autoAlpha: 0, y: 36 });
      gsap.set(sideCards, { y: (index) => (index % 2 === 0 ? 34 : -18) });

      const getCenteredX = () =>
        gallery.offsetWidth / 2 - (featureCard.offsetLeft + featureCard.offsetWidth / 2);

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: gallery,
          start: "top top",
          end: () => `+=${window.innerHeight * 2.2}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      timeline
        .fromTo(
          track,
          { x: () => getCenteredX() },
          { x: () => getCenteredX() - window.innerWidth * 0.22, ease: "none" },
          0
        )
        .to(sideCards, { y: 0, stagger: 0.04, ease: "none" }, 0)
        .to(".vision-feature-card", { scale: 1.08, ease: "none" }, 0)
        .to(fullImageRef.current, { autoAlpha: 1, scale: 1, ease: "none" }, 0.32)
        .to(track, { autoAlpha: 0, scale: 0.94, ease: "none" }, 0.45)
        .to(captionRef.current, { autoAlpha: 1, y: 0, ease: "power2.out" }, 0.72);

      sideCards.forEach((card, index) => {
        gsap.to(card, {
          x: index % 2 === 0 ? -34 : 26,
          ease: "none",
          scrollTrigger: {
            trigger: gallery,
            start: "top top",
            end: () => `+=${window.innerHeight * 2.2}`,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      });

      return () => {
        timeline.kill();
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#cfc4db] pb-20 pt-8 text-[#17313b] md:min-h-screen md:pb-10"
    >
      <div className="flex w-max items-center gap-8 text-[54px] font-extrabold leading-none text-[#FF7C4D] md:text-[58px]">
        {[...marqueeItems, ...marqueeItems].map((item, index) => (
          <div key={`${item}-${index}`} className="flex items-center gap-8">
            <span>{item}</span>
            <HandHeartIcon />
          </div>
        ))}
      </div>

      <div className="mx-auto mt-20 max-w-[1080px] px-6 text-center md:mt-24">
        <p className="mb-10 text-base font-extrabold">Our vision</p>

        <h2 className="mx-auto max-w-[930px] text-[36px] font-extrabold leading-[1.18] md:text-[54px]">
          We imagine a future where kindness leads and progress follows.
        </h2>

        <p className="mx-auto mt-6 max-w-[1040px] text-[20px] font-medium leading-[1.45] md:text-[22px]">
          Our work is grounded in the belief that small actions can spark lasting
          change. As the world evolves, we stay committed to uplifting efforts that
          empower and connect. We act not out of duty, but from a deep hope for a
          better tomorrow-whatever shape it takes.
        </p>
      </div>

      <div ref={galleryRef} className="relative mt-12 h-screen overflow-hidden md:mt-8">
        <div
          ref={fullImageRef}
          className="absolute inset-0 z-20 overflow-hidden bg-[#111]"
        >
          <img
            src={mainImg}
            alt="Volunteers preparing supplies"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/62" />
          <h3
            ref={captionRef}
            className="absolute bottom-[15%] right-[7vw] max-w-[760px] text-[34px] font-extrabold leading-none text-white drop-shadow-lg md:text-[54px]"
          >
            &mdash;where care drives change.
          </h3>
        </div>

        <div
          ref={trackRef}
          className="relative z-10 flex h-full w-max items-center gap-4 px-[7vw] will-change-transform md:gap-4"
        >
          <img
            src={womenImg}
            alt="Community member"
            className="vision-side-card h-[54vh] w-[56vw] shrink-0 rounded-[14px] object-cover shadow-[0_22px_70px_rgba(23,49,59,0.16)] md:w-[18vw]"
          />

          <div className="vision-side-card flex shrink-0 flex-col gap-4">
            <img
              src={handsImg}
              alt="Hands stacked together"
              className="h-[31vh] w-[64vw] rounded-[14px] object-cover shadow-[0_22px_70px_rgba(23,49,59,0.16)] md:w-[24vw]"
            />
            <img
              src={beachImg}
              alt="Beach cleanup volunteer"
              className="h-[31vh] w-[64vw] rounded-[14px] object-cover shadow-[0_22px_70px_rgba(23,49,59,0.16)] md:w-[24vw]"
            />
          </div>

          <div className="vision-feature-card relative h-[64vh] w-[86vw] shrink-0 origin-center overflow-hidden rounded-[14px] shadow-[0_30px_90px_rgba(23,49,59,0.24)] md:w-[46vw]">
            <img
              src={mainImg}
              alt="Volunteers preparing supplies"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/28" />
          </div>

          <div className="vision-side-card flex shrink-0 flex-col gap-4">
            <img
              src={nurseImg}
              alt="Smiling volunteer"
              className="h-[34vh] w-[64vw] rounded-[14px] object-cover shadow-[0_22px_70px_rgba(23,49,59,0.16)] md:w-[23vw]"
            />
            <img
              src={volunteerImg}
              alt="Volunteer group"
              className="h-[28vh] w-[64vw] rounded-[14px] object-cover shadow-[0_22px_70px_rgba(23,49,59,0.16)] md:w-[23vw]"
            />
          </div>

          <img
            src={packingImg}
            alt="Volunteer packing boxes"
            className="vision-side-card h-[54vh] w-[56vw] shrink-0 rounded-[14px] object-cover shadow-[0_22px_70px_rgba(23,49,59,0.16)] md:w-[18vw]"
          />
        </div>
      </div>
    </section>
  );
}

export default Vision;
