import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

export default function SocialIcons({ className = "" }) {
  return (
    <div className={`flex space-x-3 ${className}`}>
      <a href="#" aria-label="facebook">
        <FaFacebookF className="text-white hover:text-blue-300" />
      </a>
      <a href="#" aria-label="instagram">
        <FaInstagram className="text-white hover:text-pink-400" />
      </a>
      <a href="#" aria-label="twitter">
        <FaTwitter className="text-white hover:text-blue-400" />
      </a>
    </div>
  );
}
