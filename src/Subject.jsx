export function Subject({ title, timeFrames, time }) {
  return (
    <div className="subject-card card">
      <div className={`img-box ${title.toLowerCase()}`}>
        <img
          className="sub-img"
          src={`images/icon-${title.replaceAll(" ", "-").toLowerCase()}.svg`}
          alt=""
        />
      </div>
      <div className="subject-details">
        <div className="sub-title-box">
          <p className="sub-title">{title}</p>
          <img
            className="dotted-icon"
            src="images/icon-ellipsis.svg"
            alt="ellipsis"
          />
        </div>
        <div className="sub-des">
          <p className="time">{timeFrames.current}hrs</p>
          <p className="past-time">
            Last {time} - {timeFrames.previous}hrs
          </p>
        </div>
      </div>
    </div>
  );
}
