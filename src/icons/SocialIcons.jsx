import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

export default function SocialIcons({ className = "" }) {
  return (
    <div className={`flex space-x-4 ${className}`}>
      <a href="#" aria-label="facebook">
        <FaFacebookF className="text-white text-xl hover:text-blue-300" />
      </a>
      <a href="#" aria-label="instagram">
        <FaInstagram className="text-white text-xl hover:text-pink-400" />
      </a>
      <a href="#" aria-label="twitter">
        <FaTwitter className="text-white text-xl hover:text-blue-400" />
      </a>
    </div>
  );
}
