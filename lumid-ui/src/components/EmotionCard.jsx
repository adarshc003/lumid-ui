import { useState } from "react";

function EmotionCard() {

  const [value, setValue] = useState(40);

  const getEmoji = () => {
    if (value < 33) return "😢";
    if (value < 66) return "🙂";
    return "😄";
  };

  return (
    <div className="emotion-card">

      {/* HEADER */}
      <div className="emotion-header">
        <span>How was Your Day, Today ?</span>
        <div className="heart-circle">💚</div>
      </div>

      <div className="slider-labels">
        <span>Sad</span>
        <span>Well</span>
        <span>Very Happy</span>
      </div>

      {/* SLIDER */}
      <div className="slider-container">
        <div className="slider-cover">

          <div
            className="slider-fill"
            style={{ width: `${value}%` }}
          />

          <div className="dots">
            {Array.from({ length: 20 }).map((_, i) => (
              <span
                key={i}
                className={`dot ${i <= value / 5 ? "active" : ""}`}
              />
            ))}
          </div>

          <div
            className="emoji-thumb"
            style={{ left: `${value}%` }}
          >
            {getEmoji()}
          </div>

          <input
            type="range"
            min="0"
            max="100"
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
            className="range-input"
          />

        </div>
      </div>

      {/* REASON INPUT */}
      <div className="reason-row">
        <input
          className="reason-input"
          placeholder="What was the Reason to be ?"
        />
        <div className="send-circle">➤</div>
      </div>

      {/* TAGS */}
      <div className="tags">
        {[
          "Procrastination",
          "Social issues",
          "Relationship issues",
          "Anxiety",
          "Procrastination",
          "Anxiety",
          "Social issues"
        ].map((tag, i) => (
          <span key={i} className="tag">{tag}</span>
        ))}
      </div>

    </div>
  );
}

export default EmotionCard;