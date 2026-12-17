import Earth from "../../assets/images/earth.svg";
import LogoKelana from "../../assets/images/logo-kelana.svg";

// Tilted orbit with a satellite circling the earth, the same motif as the event key visual.
const ORBIT = "M10,200 a490,110 0 1,0 980,0 a490,110 0 1,0 -980,0";

const Section3 = () => {
  return (
    <div className="bg-3 bg-custom-yellow w-full h-[60vh] lg:h-fit bg-no-repeat bg-cover flex justify-center overflow-hidden">
      <div className="flex relative flex-col my-auto lg:my-0 mx-auto lg:max-w-[760px] xl:max-w-[1070px]">
        <a href="https://www.adiwarna-kelana.blacbox.net">
        <div className="z-10 hover:scale-110 hover:cursor-pointer transition-transform duration-300 ease-in-out flex items-center justify-center lg:py-12 xl:py-16">
          <div data-reveal className="relative w-[75%] lg:w-custom-earth">
            <img loading="lazy" decoding="async" src={Earth} alt="" className="w-full motion-safe:animate-spin" />
            <svg viewBox="0 0 1000 400" aria-hidden="true" className="absolute left-[-22%] top-1/2 w-[144%] max-w-none -translate-y-1/2 pointer-events-none text-custom-white">
              <g transform="rotate(-12 500 200)">
                <path d={ORBIT} fill="none" stroke="currentColor" strokeOpacity="0.75" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                <circle r="9" fill="#5C05D7" stroke="#F6F5F1" strokeWidth="3" className="orbit-dot">
                  <animateMotion dur="10s" repeatCount="indefinite" path={ORBIT} />
                </circle>
              </g>
            </svg>
          </div>
          <div className="absolute flex flex-col items-center justify-center">
            <img loading="lazy" decoding="async" src={LogoKelana} className="w-[25%] lg:pb-6 pt-16 lg:pt-0" />
            <p className="whitespace-nowrap font-jakarta-sans italic font-bold text-custom-white pb-4 lg:pb-8 text-[40px] lg:text-4lg xl:text-4xl">
              <span data-reveal="mask" className="inline-block">virtual</span>
              <span data-reveal="mask" className="inline-block font-caslon-condensed italic text-custom-white ml-4 lg:ml-5">
                experience
              </span>
            </p>
            <p data-reveal className="text-custom-white pb-20 text-[8px] lg:text-2lg xl:text-2xl">
              in partnership with Trisixfy
            </p>
          </div>
        </div>
        </a>
      </div>
    </div>
  );
};

export default Section3;
