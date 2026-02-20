import Navbar from "../components/Navbar";
import ChatInput from "../components/ChatInput";
import EmotionCard from "../components/EmotionCard";
import cat from "../assets/cat.png";
import cloud from "../assets/cloud.png";

function Home() {
  return (
    <div className="page">

      <Navbar />

      <div className="center">

        <div className="hero-section">
          <img src={cat} alt="Cat" className="cat-img" />
          <img src={cloud} alt="Cloud" className="cloud-img" />
        </div>

        <ChatInput />
        <EmotionCard />

      </div>
    </div>
  );
}

export default Home;