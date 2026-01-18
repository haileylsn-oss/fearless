import { Link } from "react-router-dom";

const socials = [
  "https://fearlesswallet.io/icons/telegram.svg",
  "https://fearlesswallet.io/icons/x.svg",
  "https://fearlesswallet.io/icons/github.svg",
  "https://fearlesswallet.io/icons/youtube.svg",
  "https://fearlesswallet.io/icons/medium.svg",
];

const Footer = () => {
  return (
    <footer className="w-full px-4 pt-24 text-white">

      {/* Community */}
      <Link to="/wallet">
        <div className="border border-gray-800 rounded-xl p-4 text-xs flex flex-col sm:flex-row items-center justify-between gap-4 mb-12 cursor-pointer hover:bg-gray-900 transition">
          <span className="text-gray-300">Join our community</span>

          <div className="flex gap-2">
            {socials.map((icon, i) => (
              <div
                key={i}
                className="w-8 h-8 flex items-center justify-center bg-gray-900 rounded-md hover:bg-gray-800 transition"
              >
                <img src={icon} alt="social icon" className="w-4 h-4" />
              </div>
            ))}
          </div>
        </div>
      </Link>

      {/* Navigation */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 px-2 py-12">

        {/* About */}
        <div>
          <h3 className="text-xs text-gray-400 mb-3">About</h3>
          <div className="flex flex-col gap-2 text-xs">
            <Link to="/wallet">Fearless Wallet</Link>
            <Link to="/wallet">Roadmap</Link>
            <Link to="/wallet">FAQ</Link>
            <Link to="/wallet">Blog</Link>
          </div>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-xs text-gray-400 mb-3">Resources</h3>
          <div className="flex flex-col gap-2 text-xs">
            <Link to="/wallet">Release notes</Link>
            <Link to="/wallet">Wiki</Link>
            <Link to="/wallet">GitHub iOS</Link>
            <Link to="/wallet">GitHub Android</Link>
            <Link to="/wallet">Brand Assets</Link>
          </div>
        </div>

        {/* Apps */}
        <div>
          <h3 className="text-xs text-gray-400 mb-3">Get our Apps</h3>
          <div className="flex flex-col gap-2 text-xs">
            <Link to="/wallet" className="flex items-center gap-2">
              <img src="https://fearlesswallet.io/icons/chrome.svg" className="w-4" />
              Chrome Extension
            </Link>
            <Link to="/wallet" className="flex items-center gap-2">
              <img src="https://fearlesswallet.io/icons/appstore.svg" className="w-4" />
              iOS App Store
            </Link>
            <Link to="/wallet" className="flex items-center gap-2">
              <img src="https://fearlesswallet.io/icons/playmarket.svg" className="w-4" />
              Android
            </Link>
            <Link to="/wallet" className="flex items-center gap-2">
              <img src="https://fearlesswallet.io/icons/github.svg" className="w-4" />
              Android APK
            </Link>
          </div>
        </div>

        {/* Badge */}
        <Link to="/wallet" className="flex items-center justify-center">
          <img
            src="https://chain.link/badge-market-data-black"
            alt="secured by chainlink"
            className="w-40"
          />
        </Link>
      </div>

      {/* Logo */}
      <Link to="/wallet" className="flex justify-center py-10">
        <img
          src="https://fearlesswallet.io/elements/fearless-logo.svg"
          alt="Fearless Wallet logo"
          className="h-8"
        />
      </Link>

      {/* Legal */}
      <div className="text-xs text-gray-400 flex flex-col sm:flex-row items-center justify-between gap-4 px-4 pb-8">
        <span>© 2020–2026 Soramitsu</span>
        <div className="flex gap-4">
          <Link to="/wallet">Privacy Policy</Link>
          <Link to="/wallet">Terms of Service</Link>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
