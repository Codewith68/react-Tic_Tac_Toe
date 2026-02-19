import { FaRegCircle, FaTimes } from "react-icons/fa";

function Icon({ name }) {
  if (name === "circle") {
    return <FaRegCircle className="icon icon-circle" />;
  }

  if (name === "cross") {
    return <FaTimes className="icon icon-cross" />;
  }

  return null;
}

export default Icon;
