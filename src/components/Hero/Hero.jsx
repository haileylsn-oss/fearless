import { useState } from "react";
import { FaBars } from "react-icons/fa";
import log from '../../assets/log.jpg'
import { Link } from "react-router-dom";

const Hero = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="pt-2 pb-4 bg-black shadow-md">
      <div className="container mx-auto flex items-center justify-between px-4">
        {/* Logo */}
        <a href="/wallet" className="flex items-center space-x-2">
          <img
            src={log}
            alt="Fearless Wallet logo"
            width={74}
            height={32}
          />
          <span className="text-xl text-white font-semibold">Fearless Wallet</span>
        </a>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-4">
          <div className="flex space-x-4">
            <a href="/wallet" className="text-xs hover:text-purple-600">
              Roadmap
            </a>
            <a href="/wallet" className="text-xs hover:text-purple-600">
              FAQ
            </a>
            <a href="/wallet" className="text-xs hover:text-purple-600">
              Blog
            </a>
            <a
              href="/wallet"
              className="flex items-center text-xs hover:text-purple-600"
            >
              Wiki
              <svg
                className="ml-1 w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M6.66667 5.77778C6.66667 4.79594 7.4626 4 8.44444 4H18.2222C19.2041 4 20 4.79594 20 5.77778V15.5556C20 16.5374 19.2041 17.3333 18.2222 17.3333C17.2404 17.3333 16.4444 16.5374 16.4444 15.5556V10.0697L7.03486 19.4793C6.34059 20.1736 5.21496 20.1736 4.5207 19.4793C3.82643 18.785 3.82643 17.6594 4.5207 16.9651L13.9303 7.55556H8.44444C7.4626 7.55556 6.66667 6.75962 6.66667 5.77778Z"
                  fill="currentColor"
                />
              </svg>
            </a>
          </div>
          <a href="/wallet" className="text-xs hover:text-purple-600">
            Community
          </a>
          
        </nav>

        {/* Mobile Menu Button */}
        <Link to={'/wallet'}>
        <button className="border  text-white px-4 rounded hover:bg-pink-900 py-2">
          Connect Wallet
        </button>
        </Link>
        <button
          className="md:hidden text-xl text-white"
          onClick={toggleMenu}
          aria-label="Menu"
        >
          <FaBars />
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-4 pt-2 pb-4 space-y-2 bg-white shadow-md">
          <a href="/wallet" className="block text-xs hover:text-purple-600">
            Roadmap
          </a>
          <a href="/wallet" className="block text-xs hover:text-purple-600">
            FAQ
          </a>
          <a href="/wallet" className="block text-xs hover:text-purple-600">
            Blog
          </a>
          <a href="/wallet" className="block text-xs hover:text-purple-600">
            Wiki
          </a>
          <a href="/wallet" className="block text-xs hover:text-purple-600">
            Community
          </a>
          <a
            href="/wallet"
            className="flex items-center bg-purple-600 text-white text-xs px-3 py-1 rounded hover:bg-purple-700"
          >
            <img
              src="/icons/download.svg"
              alt="download icon"
              className="w-4 h-4 mr-1"
            />
            Download
          </a>
        </div>
      )}
    </header>
  );
};

export default Hero;
