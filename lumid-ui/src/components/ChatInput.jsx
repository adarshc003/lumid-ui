import { HiOutlineBars3CenterLeft } from "react-icons/hi2";
import { IoSend } from "react-icons/io5";

function ChatInput() {
  return (
    <div className="chat-card">

      <input
        className="chat-input"
        placeholder="Ask Lovable to create a landing page for my a..."
      />

      <div className="chat-bottom">
        <button className="emotion-btn">
          Understand My Emotion
        </button>

       <div className="icons">

  <div className="voice-btn">
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <rect x="5" y="9" width="2" height="6" rx="1" fill="currentColor"/>
    <rect x="9" y="6" width="2" height="12" rx="1" fill="currentColor"/>
    <rect x="13" y="8" width="2" height="8" rx="1" fill="currentColor"/>
    <rect x="17" y="10" width="2" height="4" rx="1" fill="currentColor"/>
  </svg>
</div>

  <div className="send">
    <IoSend size={16} />
  </div>

</div>
      </div>

    </div>
  );
}

export default ChatInput;