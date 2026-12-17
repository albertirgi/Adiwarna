import PropTypes from "prop-types";
import { Link } from "react-router-dom";

const EventItem = ({ id, img, name, desc, date }) => {
  const href = `/event/${id}`;
  return (
    <div data-reveal className="flex flex-col w-fit">
      <div className="h-fit relative w-full transition-all duration-300 ease-in-out object-fill event-image">
        <img loading="lazy" decoding="async" src={img} alt={name} className="w-full h-full"></img>
        <Link to={href} className="link-overlay w-full h-full absolute inset-0 flex items-center justify-center text-center text-custom-white lg:text-[16px] xl:text-[20px] bg-black/50 opacity-0 transition-opacity hover:opacity-100 focus-visible:opacity-100 duration-300 ease-in-out">
          More...
        </Link>
      </div>
      <div className="h-full flex flex-col gap-y-2 lg:gap-y-0 pt-2 lg:pt-0">
        <div className="basis-3/6 lg:basis-0 lg:h-2/5">
          <h1 className="text-custom-white font-jakarta-sans font-bold text-[8px] lg:text-[22px] xl:text-[28px] lg:py-4 leading-tight">{name}</h1>
        </div>
        <div className="basis-3/6 lg:basis-0 lg:h-2/5">
          <p className="text-custom-white text-justify font-jakarta-sans font-light text-[6px] lg:text-[16px] xl:text-[20px] leading-tight lg:leading-normal">{desc}</p>
        </div>
        <div className="basis-1/6 lg:basis-0 lg:h-2/5">
          <p className="text-custom-white font-jakarta-sans font-light text-[6px] lg:text-[16px] xl:text-[24px] lg:pt-4">Date: {date}</p>
        </div>
      </div>
    </div>
  );
};
EventItem.propTypes = {
  id: PropTypes.number.isRequired,
  img: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  desc: PropTypes.string.isRequired,
  date: PropTypes.string.isRequired,
};
export default EventItem;
