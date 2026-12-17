import { Link } from "react-router-dom";
import Email from "../../../assets/images/email.svg";
import Picture1 from "../../../assets/images/works/thesis/T7/1.webp";
import Picture2 from "../../../assets/images/works/thesis/T7/2.webp";
import Picture3 from "../../../assets/images/works/thesis/T7/3.webp";
import Picture4 from "../../../assets/images/works/thesis/T7/4.webp";
import Picture5 from "../../../assets/images/works/thesis/T7/5.webp";
import Profile from "../../../assets/images/works/thesis/T7/t7-1.webp";
import Mobile1 from "../../../assets/images/works/thesis/T7/mobile/1.webp";
import Mobile2 from "../../../assets/images/works/thesis/T7/mobile/2.webp";
import Mobile3 from "../../../assets/images/works/thesis/T7/mobile/3.webp";
import Mobile4 from "../../../assets/images/works/thesis/T7/mobile/4.webp";
import Mobile5 from "../../../assets/images/works/thesis/T7/mobile/5.webp";
import FixNavbar from "../../global/FixNavbar";
import Footer from "../../global/Footer";

const T7 = () => {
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
                <Link to="/category/thesis">
                  <span className="italic font-caslon-condensed text-custom-purple">Thesis</span>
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
                  <p data-reveal="mask" className="font-bold font-jakarta-sans text-custom-purple leading-tight lg:text-[2.05em] xl:text-[2.8em]">Artikulasi Identitas Kosmopolitan pada Konten Visual Fotografi “Anomali Coffee” di Bali</p>
                </div>
                <div className="flex-col self-end">
                  <p className="font-extralight font-caslon-condensed text-custom-purple lg:text-[1.2em] xl:text-[1.6em] mb-2">Clarence Venedictta Tjahjadi</p>
                  <div className="flex">
                    <div className="w-[25%]">
                      <div className="flex mb-2">
                        <img loading="lazy" decoding="async" src={Email} className="flex justify-between items-start text-center w-[10%] lg:mr-2 xl:mr-3" />
                        <p className="font-extralight italic font-caslon-condensed text-custom-purple lg:text-[0.8em] xl:text-[0.95em]">clarencevenedictta@gmail.com</p>
                      </div>
                    </div>
                    <div className="w-[15%]"></div>
                    <div className="w-[70%]">
                      <p data-reveal className="font-semilight font-jakarta-sans text-custom-purple text-justify lg:text-[0.8em] xl:text-[1em] mb-3">
                        Identitas kosmopolitan adalah konsep pemikiran yang modern dan terbuka yang berkembang seiring dengan kemajuan era globalisasi. Konsep ini bisa diterapkan dalam berbagai aspek, termasuk dalam konten visual fotografi. Studi ini ingin memaknai bagaimana identitas kosmopolitan
                        sebagai tanda direpresentasikan melalui konten visual fotografi pada akun Instagram Anomali Coffee Bali. Untuk memahami tanda-tanda dalam foto, penelitian ini menggunakan konsep semiotika Roland Barthes seperti denotasi, konotasi, dan mitos. Metode penelitian kualitatif
                        diterapkan untuk menganalisis bagaimana identitas kosmopolitan diungkapkan melalui elemen-elemen visual dalam konten fotografi. Penelitian ini melibatkan analisis data visual dari Instagram @anomali.bali serta kajian pustaka sebagai dasar teori.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-[4.5%]"></div>
              <img data-reveal="img" loading="lazy" decoding="async" src={Profile} className="flex justify-between items-start text-center w-[37.5%]" alt="Picture1" />
            </div>
            <div className="flex gap-5 lg:mt-6 xl:mt-12 lg:mb-16 xl:mb-20">
              <div className="w-[57.8%]">
                <div className="flex flex-col gap-5">
                  <div className="flex gap-5">
                    <div>
                      <img data-reveal="img" loading="lazy" decoding="async" src={Picture1} />
                    </div>
                    <div>
                      <img data-reveal="img" loading="lazy" decoding="async" src={Picture2} />
                    </div>
                  </div>
                  <div className="flex gap-5 w-[80%] self-end">
                    <div>
                      <img data-reveal="img" loading="lazy" decoding="async" src={Picture3} />
                    </div>
                    <div>
                      <img data-reveal="img" loading="lazy" decoding="async" src={Picture4} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-[40.4%]">
                <p data-reveal className="font-semilight font-jakarta-sans text-custom-purple text-justify lg:text-[0.8em] xl:text-[1em] mb-3">
                  Penelitian ini bertujuan memberikan wawasan tentang bagaimana kafe Anomali Coffee menyampaikan identitas kosmopolitan kepada audiens melalui konten visual fotografi. Hasil penelitian menunjukkan Anomali Coffee berhasil mencerminkan budaya barat yang merupakan bentuk identitas
                  kosmopolitan melalui konten visual fotografi di Instagram.
                </p>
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
                <p data-reveal="mask" className="font-bold font-jakarta-sans text-custom-purple leading-tight text-[12px] mt-2 mb-5 pr-2">Artikulasi Identitas Kosmopolitan pada Konten Visual Fotografi “Anomali Coffee” di Bali</p>
                <div className="flex flex-col">
                  <p className="font-extralight font-caslon-condensed text-custom-purple text-[8px] mb-1">Clarence Venedictta Tjahjadi</p>
                  <div className="flex">
                    <img loading="lazy" decoding="async" src={Email} className="flex justify-between items-start text-center w-[3%] mr-1" />
                    <p className="font-extralight italic font-caslon-condensed text-custom-purple text-[7px]">clarencevenedictta@gmail.com</p>
                  </div>
                </div>
              </div>
              <img data-reveal="img" loading="lazy" decoding="async" src={Profile} className="flex justify-between items-start text-center w-[35%]" alt="Picture1" />
            </div>
            <div className="flex flex-col pl-10 mt-2">
              <p data-reveal className="font-semilight font-jakarta-sans text-custom-purple text-justify text-[8px]">
                Identitas kosmopolitan adalah konsep pemikiran yang modern dan terbuka yang berkembang seiring dengan kemajuan era globalisasi. Konsep ini bisa diterapkan dalam berbagai aspek, termasuk dalam konten visual fotografi. Studi ini ingin memaknai bagaimana identitas kosmopolitan sebagai
                tanda direpresentasikan melalui konten visual fotografi pada akun Instagram Anomali Coffee Bali. Untuk memahami tanda-tanda dalam foto, penelitian ini menggunakan konsep semiotika Roland Barthes seperti denotasi, konotasi, dan mitos. Metode penelitian kualitatif diterapkan untuk
                menganalisis bagaimana identitas kosmopolitan diungkapkan melalui elemen-elemen visual dalam konten fotografi. Penelitian ini melibatkan analisis data visual dari Instagram @anomali.bali serta kajian pustaka sebagai dasar teori.
              </p>

              <p data-reveal className="font-semilight font-jakarta-sans text-custom-purple text-justify text-[8px] mt-2">
                Penelitian ini bertujuan memberikan wawasan tentang bagaimana kafe Anomali Coffee menyampaikan identitas kosmopolitan kepada audiens melalui konten visual fotografi. Hasil penelitian menunjukkan Anomali Coffee berhasil mencerminkan budaya barat yang merupakan bentuk identitas
                kosmopolitan melalui konten visual fotografi di Instagram.
              </p>

              <div className="flex flex-col gap-2 mt-2">
                <div className="flex gap-2">
                  <img data-reveal="img" loading="lazy" decoding="async" src={Mobile1} className="flex justify-between items-start text-center w-[71%]" />
                  <img data-reveal="img" loading="lazy" decoding="async" src={Mobile2} className="flex justify-between items-start text-center w-[27%]" />
                </div>
                <div className="flex gap-2 w-[82%]">
                  <img data-reveal="img" loading="lazy" decoding="async" src={Mobile3} className="flex justify-between items-start text-center w-[40%] h-fit" />
                  <div className="flex flex-col gap-2"> 
                    <img data-reveal="img" loading="lazy" decoding="async" src={Mobile4} className="flex justify-between items-start text-center w-[100%] h-fit" />
                    <img data-reveal="img" loading="lazy" decoding="async" src={Mobile5} className="flex justify-between items-start text-center w-[100%] h-fit" />
                  </div>
                </div>
                <div className="w-full flex items-end justify-end  mb-4">
                  <p className="self-end font-light underline font-jakarta-sans text-custom-purple text-justify text-[8px]">
                    <Link to="/category">more works</Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default T7;
