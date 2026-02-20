import { TbMoodHeart } from "react-icons/tb";
import { FiTool } from "react-icons/fi";

function Navbar() {
  return (
    <div className="nav">
      <div className="menu">≡</div>

      <div className="toolkit">
        <div className="tool-icon">
          <TbMoodHeart className="heart" />
          <FiTool className="tool" />
        </div>
        <span>Comfort Toolkit</span>
      </div>
    </div>
  );
}

export default Navbar;