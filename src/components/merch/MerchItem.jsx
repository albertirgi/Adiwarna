import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { merchs } from "../global/Data";

const MerchItem = ({ id }) => {
  const href = `/merch/${id}`;
  const merch = merchs.find((merch) => merch.id == id);
  return (
    <>
      <img loading="lazy" decoding="async" src={merch.cover} alt={merch.name} className="w-full h-full"></img>
      <Link to={href} className="link-overlay w-full h-full absolute inset-0 flex items-center justify-center text-center text-custom-white lg:text-[16px] xl:text-[20px] bg-black/50 opacity-0 transition-opacity hover:opacity-100 focus-visible:opacity-100 duration-300 ease-in-out">
        More...
      </Link>
    </>
  );
};

MerchItem.propTypes = {
  id: PropTypes.number.isRequired,
};

export default MerchItem;
