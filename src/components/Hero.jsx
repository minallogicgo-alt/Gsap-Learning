import { useEffect, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import bgImage from "../assets/bg.avif";

gsap.registerPlugin(SplitText);

function Hero() {
  const heroRef = useRef(null);
  const cursorRef = useRef(null);
  const splitRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const setup = () => {
        splitRef.current && splitRef.current.revert();
        splitRef.current = SplitText.create(".text", {
          type: "chars",
        });
      };

      const animateChars = () => {
        gsap.set(splitRef.current.chars, { opacity: 0 });

        gsap.to(splitRef.current.chars, {
          opacity: 0,
          duration: 0,
        });

        gsap.to(splitRef.current.chars, {
          opacity: 1,
          duration: 0.01,
          ease: "none",
          stagger: 0.14,
          delay: 5.9,
        });

        gsap.to(cursorRef.current, {
          opacity: 0,
          duration: 0.45,
          repeat: -1,
          yoyo: true,
          ease: "power2.inOut",
          delay: 5.9,
        });
      };

      setup();
      animateChars();

      window.addEventListener("resize", setup);

      return () => {
        window.removeEventListener("resize", setup);
        splitRef.current && splitRef.current.revert();
      };
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen w-full overflow-hidden bg-white px-6 pb-6 pt-[88px] md:h-screen md:px-0 md:pb-0 md:pt-20"
    >
      {/* Background Image */}

      <div className="absolute inset-x-6 bottom-6 top-[88px] overflow-hidden rounded-[14px] md:inset-x-8 md:bottom-0 md:top-20 md:rounded-[28px]">
        <img
          src={bgImage}
          alt="Hero background"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Dark Overlay - subtle gradient */}

      <div className="absolute inset-x-6 bottom-6 top-[88px] rounded-[14px] bg-gradient-to-b from-transparent via-transparent to-black/55 md:inset-x-8 md:bottom-0 md:top-20 md:rounded-[28px] md:from-transparent md:via-transparent md:to-black/30"></div>

      {/* Big Text */}

      <div className="absolute bottom-[164px] left-11 z-10 flex max-w-[78vw] items-end [perspective:400px] md:bottom-12 md:left-8 md:max-w-[92vw]">
        <h1 className="text text-[clamp(58px,15vw,260px)] font-extrabold text-[#FF7C4D] leading-none drop-shadow-lg md:text-[clamp(86px,18vw,260px)]">
          GiveWell
        </h1>
        <span
          ref={cursorRef}
          className="mb-[0.08em] ml-3 h-[0.75em] w-[0.06em] bg-[#FF7C4D] drop-shadow-lg"
        />
      </div>

      {/* Right Side Text */}

      <div className="absolute bottom-10 left-11 right-10 z-10 max-w-[320px] md:bottom-20 md:left-auto md:right-10 md:max-w-md">
        <p className="text-[20px] font-extrabold leading-[1.45] text-white drop-shadow-md md:text-2xl md:font-semibold md:leading-relaxed">
          Join us in transforming dreams into reality.
          Your support can make a significant impact
          on the causes that matter most.
        </p>
      </div>
    </section>
  );
}

export default Hero;
