import { useState } from "react";
import { Subject } from "./Subject";
import subjects from "./util/data.json";

export default function App() {
  const [time, setTime] = useState("day");
  return (
    <main>
      <div className="grid-section">
        <div className="person-card card">
          <div className="personal-details">
            <img
              className="per-img"
              src="images/image-jeremy.png"
              alt="Personal-Image"
            />
            <div className="details">
              <h1 className="name">
                {" "}
                <span className="report">Report for</span> Jeremy Robson
              </h1>
            </div>
          </div>
          <ul className="time-list card">
            <li
              className={`time-item ${time === "day" && "active"}`}
              onClick={() => {
                setTime("day");
              }}
            >
              Daily
            </li>
            <li
              className={`time-item ${time === "week" && "active"}`}
              onClick={() => {
                setTime("week");
              }}
            >
              Weekly
            </li>
            <li
              className={`time-item ${time === "month" && "active"}`}
              onClick={() => {
                setTime("month");
              }}
            >
              Monthly
            </li>
          </ul>
        </div>
        {subjects.map((subject) => (
          <Subject
            key={subject.title}
            title={subject.title}
            time={time}
            timeFrames={
              time === "day"
                ? subject.timeframes.daily
                : time === "week"
                  ? subject.timeframes.weekly
                  : subject.timeframes.monthly
            }
          />
        ))}
      </div>
    </main>
  );
}
