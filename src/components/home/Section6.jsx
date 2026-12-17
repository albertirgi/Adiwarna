import Sponsor1 from "../../assets/images/sponsor-1.svg";
import Sponsor2 from "../../assets/images/sponsor-2.svg";
import Sponsor3 from "../../assets/images/sponsor-3.svg";
import Sponsor4 from "../../assets/images/sponsor-4.svg";
import Sponsor5 from "../../assets/images/sponsor-5.svg";
import Sponsor6 from "../../assets/images/sponsor-6.svg";
import Sponsor7 from "../../assets/images/sponsor-7.svg";
import Sponsor8 from "../../assets/images/sponsor-8.svg";

export const Section6 = () => {
  return (
    <div className="bg-6 relative w-full h-[60vh] lg:h-fit bg-no-repeat bg-cover lg:px-14 xl:px-20">
      <div className="flex relative flex-col w-full mx-auto lg:max-w-[1024px] xl:max-w-[1440px]">
        <h2 className="whitespace-nowrap relative self-start text-center text-custom-white leading-tight lg:mt-20 text-[20px] mt-8 lg:text-3lg xl:mt-28 xl:text-3xl mx-3 lg:mx-0">
          <span data-reveal="mask" className="inline-block font-caslon-display text-custom-purple mr-1 text-[24px] lg:text-[70px] lg:mr-3 xl:text-[110px] xl:mr-5">in</span>
          <span data-reveal="mask" className="inline-block font-caslon-condensed italic text-custom-purple ">partner</span>
          <span data-reveal="mask" className="inline-block font-caslon-display text-[24px] lg:text-[70px] xl:text-[110px] text-custom-purple">ships with</span>
        </h2>
        <div className="relative self-center lg:mt-14 lg:mb-28 xl:mt-20 xl:mb-36 xl:w-[900px]">
          <div className="flex justify-center items-center gap-10 mb-12 lg:mb-20 mt-16 lg:mt-10">
            <img data-reveal loading="lazy" decoding="async" src={Sponsor1} alt="" className="w-3/4" />
          </div>
          {/* Desktop View */}
          <div className=" hidden lg:flex justify-center items-center gap-10 mb-20">
            <img data-reveal loading="lazy" decoding="async" src={Sponsor2} alt="" className="w-full" />
            <img data-reveal loading="lazy" decoding="async" src={Sponsor3} alt="" className="w-full" />
            <img data-reveal loading="lazy" decoding="async" src={Sponsor4} alt="" className="w-full" />
            <img data-reveal loading="lazy" decoding="async" src={Sponsor5} alt="" className="w-full" />
            <img data-reveal loading="lazy" decoding="async" src={Sponsor6} alt="" className="w-full" />
          </div>

          {/* Mobile View */}
          <div>
            <div className="flex justify-center items-center gap-2">
              <img data-reveal loading="lazy" decoding="async" src={Sponsor2} alt="" className="w-1/6" />
              <img data-reveal loading="lazy" decoding="async" src={Sponsor3} alt="" className="w-1/6" />
              <img data-reveal loading="lazy" decoding="async" src={Sponsor4} alt="" className="w-1/6" />
            </div>
            <div className="flex justify-center items-center gap-2 mb-8">
              <img data-reveal loading="lazy" decoding="async" src={Sponsor5} alt="" className="w-1/6" />
              <img data-reveal loading="lazy" decoding="async" src={Sponsor6} alt="" className="w-1/6" />
            </div>
          </div>

          <div className="flex justify-center items-center gap-2 lg:gap-10">
            <img data-reveal loading="lazy" decoding="async" src={Sponsor7} alt="" className="w-1/6" />
            <img data-reveal loading="lazy" decoding="async" src={Sponsor8} alt="" className="w-1/6" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section6;
