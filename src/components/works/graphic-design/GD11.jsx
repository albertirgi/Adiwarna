import { Link } from "react-router-dom";
import FixNavbar from "../../global/FixNavbar";
import Footer from "../../global/Footer";
import Profile from "../../../assets/images/works/graphicDesign/GD11/gd11-1.webp";
import Picture1 from "../../../assets/images/works/graphicDesign/GD11/1.webp";
import Picture2 from "../../../assets/images/works/graphicDesign/GD11/2.webp";
import Picture3 from "../../../assets/images/works/graphicDesign/GD11/3.webp";
import Picture4 from "../../../assets/images/works/graphicDesign/GD11/4.webp";
import Picture5 from "../../../assets/images/works/graphicDesign/GD11/5.webp";
import Mobile1 from "../../../assets/images/works/graphicDesign/GD11/mobile/1.webp";
import Mobile2 from "../../../assets/images/works/graphicDesign/GD11/mobile/2.webp";
import Mobile3 from "../../../assets/images/works/graphicDesign/GD11/mobile/3.webp";
import Mobile4 from "../../../assets/images/works/graphicDesign/GD11/mobile/4.webp";
import Mobile5 from "../../../assets/images/works/graphicDesign/GD11/mobile/5.webp";
import LinkedIn from "../../../assets/images/linkedin.svg";
import Behance from "../../../assets/images/behance.svg";
import Email from "../../../assets/images/email.svg";

const GD11 = () => {
  return (
    <div>
      <FixNavbar />
      <div className="bg-category bg-no-repeat bg-cover h-fit px-3 lg:px-14 xl:px-20">
        <div className="flex relative flex-col w-full mx-auto lg:max-w-[1024px] xl:max-w-[1440px]">
          <div className="text-[8px] lg:text-2lg lg:mt-24 xl:text-2xl xl:mt-28 mt-16 lg:mt-0">
            <div className="flex flex-1 items-center justify-between">
              <div>
                <Link to="/category">
                  <span className="font-medium font-jakarta-sans text-custom-purple mr-0.5 lg:mr-1 xl:mr-2">currated</span>
                  <span className="italic font-medium font-caslon-condensed text-custom-purple">works</span>
                </Link>
              </div>
              <div>
                <Link to="/category/graphic-design">
                  <span className="italic font-caslon-condensed text-custom-purple">Graphic Design</span>
                </Link>
              </div>
            </div>
          </div>
          {/* Desktop View */}
          <div className="hidden lg:block">
            <div className="lg:text-2lg xl:text-2xl lg:mt-8 xl:mt-20 lg:mb-2 xl:mb-3"></div>
            <div className="flex">
              <div className="w-[58%] flex flex-col justify-between">
                <div className="flex-col mb-5">
                  <p data-reveal="mask" className="font-bold font-jakarta-sans text-custom-purple leading-tight lg:text-[2.05em] xl:text-[2.9em]">Saktisangraha</p>
                </div>
                <div className="flex-col self-end">
                  <p className="font-extralight font-caslon-condensed text-custom-purple lg:text-[1.2em] xl:text-[1.6em] mb-2">Miguel Vicenso</p>
                  <div className="flex">
                    <div className="w-[25%]">
                      <div className="flex mb-2">
                        <img loading="lazy" decoding="async" src={Email} className="flex justify-between items-start text-center w-[10%] lg:mr-2 xl:mr-3" />
                        <p className="font-extralight italic font-caslon-condensed text-custom-purple lg:text-[0.8em] xl:text-[0.95em]">miguelvicenso85@gmail.com</p>
                      </div>
                      <div className="flex mb-2">
                        <img loading="lazy" decoding="async" src={LinkedIn} className="flex justify-between items-start text-center w-[10%] lg:mr-2 xl:mr-3" />
                        <p className="font-extralight italic font-caslon-condensed text-custom-purple lg:text-[0.8em] xl:text-[0.95em]">Miguel Vicenso</p>
                      </div>
                      <div className="flex mb-2">
                        <img loading="lazy" decoding="async" src={Behance} className="flex justify-between items-start text-center w-[10%] lg:mr-2 xl:mr-3" />
                        <p className="font-extralight italic font-caslon-condensed text-custom-purple lg:text-[0.8em] xl:text-[0.95em]">Miguel Vicenso</p>
                      </div>
                    </div>
                    <div className="w-[10%]"></div>
                    <div className="w-[70%]">
                      <p data-reveal className="font-semilight font-jakarta-sans text-custom-purple text-justify lg:text-[0.8em] xl:text-[1em] mb-3">
                        Berawal dari hobi dan kecintaan saya terhadap karya fiksi seperti video gim, komik, dan film bertema fantasi, saya menyadari bahwa hampir semua karya fiksi yang saya nikmati berasal dari luar negeri. Sayangnya, sangat sedikit karya fiksi berkualitas dari Indonesia yang mampu
                        menarik perhatian. Di tengah arus globalisasi yang kuat, budaya Indonesia pun mulai tergeser oleh pengaruh budaya asing, salah satunya melalui karya fiksi.
                      </p>
                      <p data-reveal className="font-semilight font-jakarta-sans text-custom-purple text-justify lg:text-[0.8em] xl:text-[1em] mb-3">
                        Padahal, Indonesia memiliki warisan dan tradisi yang begitu kaya dan menakjubkan, yang dapat menjadi sumber inspirasi luar biasa untuk karya fiksi. Dari pemahaman ini, lahirlah ide untuk menciptakan konsep cerita dan visual berdasarkan senjata tradisional Indonesia. Setiap
                        senjata akan dihidupkan melalui cerita dan konsep visual yang fantastis, lengkap dengan karakter pendukung yang memperkaya narasi
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-[4.5%]"></div>
              <img data-reveal="img" loading="lazy" decoding="async" src={Profile} className="flex justify-between items-start text-center w-[37.5%]" alt="Picture1" />
            </div>
            <div className="flex gap-5 lg:mt-6 xl:mt-12">
              <div className="w-[53.5%]">
                <div className="flex flex-col gap-5">
                  <img data-reveal="img" loading="lazy" decoding="async" src={Picture1} className="flex justify-between items-start text-center" />
                </div>
              </div>
              <div className="w-[46.5%]">
                <div className="w-[100%] flex-col">
                  <p data-reveal className="font-semilight font-jakarta-sans text-custom-purple text-justify lg:text-[0.8em] xl:text-[1em] mb-3">
                    Semua ini akan dikumpulkan dalam sebuah buku yang tidak hanya menampilkan cerita, tetapi juga konsep visual senjata tradisional dalam bentuk fantasi. Buku ini akan menjadi jembatan antara warisan budaya Indonesia dan dunia fantasi, menghidupkan kembali tradisi dengan cara yang
                    baru dan menarik.
                  </p>
                  <div className="w-[55%] gap-5 flex">
                    <img data-reveal="img" loading="lazy" decoding="async" src={Picture2} className="flex justify-between items-start text-center" />
                  </div>
                </div>
              </div>
            </div>
            <div className="flex gap-5 lg:mb-16 xl:mb-20 mt-5 justify-end">
              <div className="w-[30%]">
                <img data-reveal="img" loading="lazy" decoding="async" src={Picture3} />
              </div>
              <div className="w-[25%]">
                <img data-reveal="img" loading="lazy" decoding="async" src={Picture4} />
              </div>
              <div className="w-[30%]">
                <img data-reveal="img" loading="lazy" decoding="async" src={Picture5} />
              </div>
            </div>
            <div className="flex flex-col relative lg:pb-56 xl:pb-72">
              <p className="self-end font-light underline font-jakarta-sans text-custom-purple text-justify xl:text-[1.5em]">
                <Link to="/category">more works</Link>
              </p>
            </div>
          </div>

          {/* Mobile View */}
          <div className="flex flex-col lg:hidden">
            <div className="flex mt-8">
              <div className="w-full h-full flex flex-col">
                <p data-reveal="mask" className="font-bold font-jakarta-sans text-custom-purple leading-tight text-[12px] mt-2 mb-10">Saktisangraha</p>
                <div className="flex flex-col">
                  <p className="font-extralight font-caslon-condensed text-custom-purple text-[8px] mb-1">Miguel Vicenso</p>
                  <div className="flex">
                    <img loading="lazy" decoding="async" src={Email} className="flex justify-between items-start text-center w-[3%] mr-1" />
                    <p className="font-extralight italic font-caslon-condensed text-custom-purple text-[7px]">miguelvicenso85@gmail.com</p>
                  </div>
                  <div className="flex">
                    <img loading="lazy" decoding="async" src={LinkedIn} className="flex justify-between items-start text-center w-[3%] mr-1" />
                    <p className="italic font-extralight font-caslon-condensed text-custom-purple text-[7px]">Miguel Vicenso</p>
                  </div>
                  <div className="flex">
                    <img loading="lazy" decoding="async" src={Behance} className="flex justify-between items-start text-center w-[3%] mr-1" />
                    <p className="italic font-extralight font-caslon-condensed text-custom-purple text-[7px]">Miguel Vicenso</p>
                  </div>
                </div>
              </div>
              <img data-reveal="img" loading="lazy" decoding="async" src={Profile} className="flex justify-between items-start text-center w-[35%]" alt="Picture1" />
            </div>
            <div className="flex flex-col pl-10 mt-2">
              <p data-reveal className="font-semilight font-jakarta-sans text-custom-purple text-justify text-[8px]">
                Berawal dari hobi dan kecintaan saya terhadap karya fiksi seperti video gim, komik, dan film bertema fantasi, saya menyadari bahwa hampir semua karya fiksi yang saya nikmati berasal dari luar negeri. Sayangnya, sangat sedikit karya fiksi berkualitas dari Indonesia yang mampu menarik
                perhatian. Di tengah arus globalisasi yang kuat, budaya Indonesia pun mulai tergeser oleh pengaruh budaya asing, salah satunya melalui karya fiksi.
              </p>

              <p data-reveal className="font-semilight font-jakarta-sans text-custom-purple text-justify text-[8px] mt-2">
                Padahal, Indonesia memiliki warisan dan tradisi yang begitu kaya dan menakjubkan, yang dapat menjadi sumber inspirasi luar biasa untuk karya fiksi. Dari pemahaman ini, lahirlah ide untuk menciptakan konsep cerita dan visual berdasarkan senjata tradisional Indonesia. Setiap senjata
                akan dihidupkan melalui cerita dan konsep visual yang fantastis, lengkap dengan karakter pendukung yang memperkaya narasi
              </p>

              <p data-reveal className="font-semilight font-jakarta-sans text-custom-purple text-justify text-[8px] mt-2">
                Semua ini akan dikumpulkan dalam sebuah buku yang tidak hanya menampilkan cerita, tetapi juga konsep visual senjata tradisional dalam bentuk fantasi. Buku ini akan menjadi jembatan antara warisan budaya Indonesia dan dunia fantasi, menghidupkan kembali tradisi dengan cara yang baru
                dan menarik.
              </p>

              <div className="flex flex-col gap-2 mt-2">
                <img data-reveal="img" loading="lazy" decoding="async" src={Mobile1} className="flex justify-between items-start text-center w-[100%] h-fit" />
                <div className="flex gap-2">
                  <img data-reveal="img" loading="lazy" decoding="async" src={Mobile2} className="flex justify-between items-start text-center w-[48%] h-fit" />
                  <img data-reveal="img" loading="lazy" decoding="async" src={Mobile3} className="flex justify-between items-start text-center w-[50%] h-fit" />
                </div>
                <div className="flex gap-2">
                  <img data-reveal="img" loading="lazy" decoding="async" src={Mobile4} className="flex justify-between items-start text-center w-[30.5%] h-fit" />
                  <img data-reveal="img" loading="lazy" decoding="async" src={Mobile5} className="flex justify-between items-start text-center w-[67.5%] h-fit" />
                </div>{" "}
              </div>
              <div className="w-full flex items-end justify-end mt-8 mb-4">
                <p className="self-end font-light underline font-jakarta-sans text-custom-purple text-justify text-[8px]">
                  <Link to="/category">more works</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default GD11;
