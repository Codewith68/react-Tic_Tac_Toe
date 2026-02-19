import Icon from "../Icon/Icon";
import "./Card.css";

function Card({ iconName, onPlay, isDisabled, isWinning }) {
  return (
    <button
      type="button"
      className={`card ${iconName ? "filled" : ""} ${isWinning ? "winning" : ""}`}
      onClick={onPlay}
      disabled={isDisabled}
      aria-label={iconName ? `Cell marked ${iconName}` : "Empty cell"}
    >
      <Icon name={iconName} />
    </button>
  );
}

export default Card;
