import pinkBg from "../assets/6802fc54afb8dcd46830bebd_pinkish.avif";

function Empower() {
  const rows = [
    { number: "01", title: "Mission & engagement" },
    { number: "02", title: "Spread Global Awareness" },
    { number: "03", title: "Organize grant funding" },
    { number: "04", title: "Ignite sustainable Impact", active: true },
  ];

  return (
    <section className="w-full bg-[#f4eee8] px-3 py-4 sm:px-5">
      <div className="relative overflow-hidden rounded-[16px] bg-[#f6f2ee] px-9 py-16 shadow-[inset_0_0_80px_rgba(19,49,59,0.05)] sm:px-14 md:min-h-[690px] md:py-28">
        <div className="pointer-events-none absolute inset-0 opacity-[0.16] [background-image:radial-gradient(#17313b_0.7px,transparent_0.7px)] [background-size:18px_18px]" />

        <div className="relative z-10 max-w-[1540px]">
          <p className="mb-10 text-base font-semibold text-[#17313b] md:mb-14">
            Empower
          </p>

          <div className="w-full">
            {rows.map((row) => (
              <div
                key={row.number}
                className={`border-b py-5 md:py-6 ${
                  row.active ? "border-[#17313b]" : "border-[#839096]"
                }`}
              >
                <div className="flex items-baseline gap-5 md:gap-7">
                  <span
                    className={`w-8 text-[22px] font-bold leading-none md:w-12 md:text-3xl ${
                      row.active ? "text-[#073441]" : "text-[#7f8e91]"
                    }`}
                  >
                    {row.number}
                  </span>
                  <h2
                    className={`text-[24px] font-extrabold leading-[1.15] tracking-normal md:text-[42px] ${
                      row.active ? "text-[#073441]" : "text-[#7f8e91]"
                    }`}
                  >
                    {row.title}
                  </h2>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="relative z-10 mt-8 h-[430px] w-full overflow-hidden rounded-[6px] bg-cover bg-center px-5 py-20 text-center md:absolute md:right-[13%] md:top-[76px] md:z-20 md:mt-0 md:h-[540px] md:w-[386px] md:px-9"
          style={{
            backgroundImage: `url(${pinkBg})`,
          }}
        >
          <h2 className="mt-28 mb-5 text-[22px] font-extrabold text-[#17313b] md:mt-44 md:mb-6 md:text-2xl">
            Why do we do this
          </h2>

          <p className="text-[16px] font-bold leading-[1.45] text-[#17313b]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin enim neque,
            varius ut lorem eget, blandit venenatis felis. Sed tellus magna,
            elementum non commodo sit amet, finibus eu nunc. Integer bibendum
            gravida scelerisque.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Empower;
