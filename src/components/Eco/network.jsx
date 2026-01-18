import React, { useState } from "react";
import { Link } from "react-router-dom";

const networks = [
  { name: "Ethereum", logo: "Ethereum.svg" },
  { name: "The Open Network", logo: "ton.svg" },
  { name: "Polygon", logo: "Polygon.svg" },
  { name: "Kusama", logo: "Kusama.svg" },
  { name: "Polkadot", logo: "Polkadot.svg" },
  { name: "BNB Chain", logo: "bnbchain.svg" },
  { name: "Arbitrum", logo: "Arbitrum.svg" },
  { name: "SORA", logo: "SORA.svg" },
  { name: "Avalanche", logo: "Avalanche.svg" },
  { name: "Moonbeam", logo: "Moonbeam.svg" },
  { name: "Moonriver", logo: "Moonriver.svg" },
  { name: "XLayer", logo: "xlayerchain.svg" },
  { name: "Kaia", logo: "kaia.svg" },
  // Add more networks here...
];

const benefits = [
  {
    title: "Self-custody",
    text: "You and only you own your crypto. No access or control over your assets!",
    icon: "https://fearlesswallet.io/icons/user.svg",
    accent: true,
  },
  {
    title: "100% open source",
    text: "Our website, T&Cs, GitHub repositories, roadmap, and dev status are all accessible within the app.",
    icon: "https://fearlesswallet.io/icons/github.svg",
  },
  {
    title: "Encryption",
    text: "Top-tier security with up-to-date crypto protocols for Ethereum and Polkadot, ensuring robust encryption.",
    icon: "https://fearlesswallet.io/icons/lock.svg",
  },
  {
    title: "Zero tracking",
    text: "Passwords and keys are generated on your device, so only you control your data and accounts.",
    icon: "https://fearlesswallet.io/icons/fingerprint.svg",
  },
  {
    title: "Wallet management",
    text: "Select any Fearless-controlled wallet, import existing ones, or create new wallets easily.",
    icon: "https://fearlesswallet.io/icons/wallet.svg",
  },
];



const NetworksSection = () => {
  const [search, setSearch] = useState("");

  const filteredNetworks = networks.filter((network) =>
    network.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
    <section className="w-full px-4 mb-20">
      <div className="rounded-lg bg-gray-900 px-8 pt-16 text-center networks">
        {/* Canvas placeholder */}
        <div className="parent bg-gray-800 rounded-lg mb-8">
          <canvas
            width="517"
            height="627"
            style={{
              width: "100%",
              height: "500px",
              background: "transparent",
            }}
          />
        </div>

        {/* Title */}
        <h2 className="max-w-xl mx-auto mb-4 text-3xl font-bold text-pink-600">
          80+ Networks
        </h2>
        <p className="max-w-xl mx-auto text-gray-300 mb-8">
          Fearless Wallet supports over 80 networks, including TON, Ethereum,
          Polkadot, BSC, Avalanche, Arbitrum, Optimism, Moonbeam, Analog,
          Liberland, SORA, and many more.
        </p>

        {/* Search */}
        <div className="max-w-md mx-auto mb-6 relative">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search supported networks"
            className="w-full px-4 py-2 text-sm rounded bg-gray-800 text-gray-200 placeholder-gray-500 border border-gray-700 focus:outline-none focus:border-pink-600"
          />
        </div>

        {/* Network list */}
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 text-left">
          {filteredNetworks.map((network) => (
            <a
              key={network.name}
              href="/wallet"
              className="flex items-center gap-3 p-2 rounded bg-gray-800 hover:bg-gray-700 transition"
            >
              <img
                src={`https://fearlesswallet.io/networks/${network.logo}`}
                alt={network.name}
                className="w-8 h-8 object-contain"
              />
              <span className="text-gray-200 font-medium">{network.name}</span>
              <img
                src="https://fearlesswallet.io/icons/arrow-right-inverse.svg"
                alt="arrow"
                className="w-4 h-4 ml-auto"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
     <section className="w px-3xs mb-3xl">
      <div className="banner bg-block rounded-s flex flex-col md:flex-row items-center">
        {/* Text Content */}
        <div className="text md:w-1/2 p-4">
          <h2 className="text-2xl md:text-3xl mb-2 font-bold text-white">Earn with Staking</h2>
          <p className="color-secondary text-sm md:text-base text-white">
            Stake across 7+ networks, earn rewards, and contribute to network security.
          </p>
          {/* Optional button linking to wallet page */}
          <a
            href="/wallet"
            className="inline-block mt-4 bg-pink-600 text-white px-6 py-2 rounded font-bold hover:bg-purple-700"
          >
            Start Staking
          </a>
        </div>

        {/* Image */}
        <div className="image pt-4 md:pt-0 md:w-1/2 flex justify-center">
          <img
            src="https://fearlesswallet.io/features/stake.svg"
            alt="Staking"
            className="w-64 md:w-80"
          />
        </div>
      </div>
    </section>
    <section className="w-full px-4 mb-20">
      <Link to="/wallet">
        {/* Heading */}
        <h2 className="text-center max-w-2xl mx-auto mb-4 text-3xl md:text-4xl font-semibold">
          <span className="text-pink-500">Security</span> You Can Trust,{" "}
          <span className="text-pink-500">Privacy</span> You Control
        </h2>

        <p className="text-center max-w-xl mx-auto mb-12 text-sm text-gray-400">
          Own your funds and data while we take care of your security — fearlessly.
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 rounded-xl overflow-hidden">
          {benefits.map((item, index) => (
            <div
              key={index}
              className={`p-6 rounded-xl bg-gray-900 hover:bg-gray-800 transition cursor-pointer ${
                item.accent ? "border border-pink-500/30" : ""
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-lg">
                  <img src={item.icon} alt={item.title} className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-medium text-white">
                  {item.title}
                </h3>
              </div>

              <p className="text-sm text-gray-400">{item.text}</p>
            </div>
          ))}
        </div>
      </Link>
    </section>
     (
    <section className="w-full px-4 mb-24 overflow-hidden">
      <Link to="/wallet">
        {/* Sliding headline */}
        <div className="border border-gray-800 rounded-xl py-6 mb-16 overflow-hidden">
          <div className="flex gap-6 whitespace-nowrap animate-marquee">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center gap-4 text-3xl md:text-4xl font-semibold px-6">
                <span className="text-white">Fearlessly</span>
                <img src="https://fearlesswallet.io/icons/fire.svg" alt="Fire" className="w-6 h-6" />
                <span className="text-pink-500">Feature-ready</span>
                <img src="https://fearlesswallet.io/icons/networks.svg" alt="Networks" className="w-6 h-6" />
              </div>
            ))}
          </div>
        </div>

        {/* Text content */}
        <p className="max-w-2xl mx-auto mb-8 text-lg font-semibold text-center text-white">
          Fearless Wallet's goal is to empower you to take{" "}
          <span className="text-pink-500">charge of your financial destiny</span>.
          With <span className="text-pink-500">our easy-to-use tools</span> and
          blockchain flexibility, managing and growing your portfolio has never
          been easier or more exciting.
        </p>

        <p className="max-w-2xl mx-auto mb-16 text-lg font-semibold text-center text-white">
          Join us and <span className="text-pink-500">Stay Fearless!</span>
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <div className="flex items-center gap-3 px-6 py-3 bg-gray-900 rounded-lg hover:bg-gray-800 transition cursor-pointer">
            <img src="https://fearlesswallet.io/icons/desktop.svg" alt="desktop icon" className="w-5 h-5" />
            <span className="text-sm font-bold text-white">Get extension</span>
          </div>

          <div className="flex items-center gap-3 px-6 py-3 bg-gray-900 rounded-lg hover:bg-gray-800 transition cursor-pointer">
            <img src="https://fearlesswallet.io/icons/mobile.svg" alt="mobile icon" className="w-5 h-5" />
            <span className="text-sm font-bold text-white">Get mobile app</span>
          </div>
        </div>
      </Link>
    </section>
    </>
  );
};

export default NetworksSection;
