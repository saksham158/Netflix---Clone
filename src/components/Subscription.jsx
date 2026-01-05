import React from "react";

function Subscription() {
  return (
    <div className="bg-black py-16">
      <div className="max-w-4xl mx-auto px-6 flex flex-col items-center gap-6">

        <p className="text-center text-lg md:text-xl text-white">
          Ready to watch? Enter your email to create or restart your membership.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 w-full justify-center">
          <input
            type="email"
            placeholder="Email address"
            className="flex-1 bg-black border border-gray-500 rounded
                       px-4 py-4 text-white text-lg
                       placeholder-gray-400 focus:outline-none
                       focus:border-white"
          />

          <button
            className="bg-red-600 hover:bg-red-700 transition-colors
                       text-white text-xl font-semibold
                       px-6 py-4 rounded flex items-center justify-center"
          >
            Get Started
            <span className="ml-2 text-2xl">›</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Subscription;
