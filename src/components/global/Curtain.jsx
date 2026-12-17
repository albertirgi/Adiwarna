import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import LogoKelanaOnly from "../../assets/images/logo-kelana-only.svg";
import { holdReveals } from "../../helpers/reveal";

// Purple-over-yellow curtain that lifts off the new page after every in-app navigation.
const Curtain = () => {
  const { key } = useLocation();
  const first = key === "default"; // first page load: Home has its own intro

  useLayoutEffect(() => {
    if (!first) holdReveals(450);
  }, [key, first]);

  if (first) return null;
  return (
    <div key={key} className="curtain" aria-hidden="true">
      <div />
      <div>
        <img src={LogoKelanaOnly} alt="" />
      </div>
    </div>
  );
};

export default Curtain;
