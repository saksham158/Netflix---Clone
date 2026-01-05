
function Nav() {

    return (
        <>
  <div className="relative h-screen w-full bg-[url('/net.jpg')] bg-cover bg-center text-white">
    <div className="absolute inset-0 bg-black/80"></div>
    <div className="absolute inset-0 bg-gradient from-black via-black/40 to-transparent"></div>
    <div className="relative z-10 px-30 py-5 h-full">

      <div className="flex justify-between items-center">
        <div className="text-4xl font-bold text-red-600">
          NETFLEX
        </div>

        <div className="flex">
          <select className="pr-25 border border-gray-500 p-1 mr-2 rounded bg-black/60">
            <option className="text-black">English</option>
            <option className="text-black">Hindi</option>
            <option className="text-black">French</option>
          </select>

          <button className="bg-red-600 px-5 py-1 rounded">
            Sign In
          </button>
        </div>
      </div>
      <div className="py-30 flex flex-col items-center text-center">

        <div className="text-6xl font-bold w-150">
          Unlimited movies, shows, and more
        </div>

        <div className="py-5 font-bold text-[18px]">
          Starts at ₹149. Cancel at any time.
        </div>

        <p>
          Ready to watch? Enter your email to create or restart your membership.
        </p>

        <div className="py-5 flex">
          <input
            className="border border-gray-600 bg-black/60 pr-30 px-4 py-3 rounded mr-3"
            type="text"
            placeholder="Email Address"
          />

          <button className="bg-red-700 px-10 py-3 font-bold text-2xl rounded">
            Get Started
          </button>
        </div>

      </div>

    </div>
  </div>
</>

    )
}

export default Nav;