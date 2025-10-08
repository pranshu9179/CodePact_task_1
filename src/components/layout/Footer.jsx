import SocialIcons from "../../icons/SocialIcons";

export default function Footer() {
  return (
    <footer className="bg-[#4b362f] text-white py-10 mt-8">
      <div className="container mx-auto px-4 grid md:grid-cols-3 gap-6">
        <div>
          <img
            src="/src/assets/images/logo.png"
            className="w-28 mb-2"
            alt="logo"
          />
          <p className="text-sm">For the ones who love modesty</p>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Customer Service</h4>
          <ul className="text-sm space-y-1">
            <li>Shipping</li>
            <li>Returns</li>
            <li>Support</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Follow Us</h4>
          <SocialIcons />
        </div>
      </div>
      <div className="mt-8 text-center text-sm text-white/70">
        &copy; {new Date().getFullYear()} Comfo. All rights reserved.
      </div>
    </footer>
  );
}
