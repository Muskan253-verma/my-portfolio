import { FaHeart } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div>
        © {new Date().getFullYear()} Muskan Verma
      </div>

      <div>
        Built with <FaHeart /> & React.js
      </div>

    </footer>
  );
}

export default Footer;