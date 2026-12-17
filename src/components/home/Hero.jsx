import LoadingVideo from "../../assets/videos/loading.mp4";
import LoadingPoster from "../../assets/videos/loading-poster.webp";
import MainVideo from "../../assets/videos/main_video.mp4";
import KelanaMotion from "../../assets/videos/kelana-motion.webp";

const Hero = () => {
  return (
    <div className="hero">
      {/* -- LOADING VIDEO -- */}
      <video
        id="loadingVideo"
        className="w-full h-screen object-cover absolute z-50"
        src={LoadingVideo}
        poster={LoadingPoster}
        autoPlay
        muted
        playsInline
      ></video>

      {/* -- MAIN VIDEO -- */}
      <section id="main-video" className="hidden relative overflow-hidden">
        <video
          id="mainVideo"
          className="w-full h-screen object-cover zoom-settle"
          src={MainVideo}
          type="video/mp4"
          autoPlay
          muted
          loop
          playsInline
        ></video>
        <div className="absolute top-0 left-0 w-full h-full flex justify-center items-center">
          {/* 13.125vw = the old 1920px canvas scale on desktop (252/1920); never below 190px on phones */}
          <img id="kelanaMotion" src={KelanaMotion} alt="kelana" className="w-[clamp(190px,13.125vw,252px)]" />
        </div>
      </section>
    </div>
  );
};

export default Hero;
