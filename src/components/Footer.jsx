function Footer() {
  return (
    <footer className="bg-black text-gray-400 py-16">
      <div className="max-w-6xl mx-auto px-6">
    
        <p className="mb-8 text-base">
          Questions?{" "}
          <a href="#" className="underline hover:text-gray-300">
            Contact us.
          </a>
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-y-4 gap-x-6 text-sm">
          <a href="#" className="underline hover:text-gray-300">FAQ</a>
          <a href="#" className="underline hover:text-gray-300">Help Center</a>
          <a href="#" className="underline hover:text-gray-300">Account</a>
          <a href="#" className="underline hover:text-gray-300">Media Center</a>

          <a href="#" className="underline hover:text-gray-300">Investor Relations</a>
          <a href="#" className="underline hover:text-gray-300">Jobs</a>
          <a href="#" className="underline hover:text-gray-300">Ways to Watch</a>
          <a href="#" className="underline hover:text-gray-300">Terms of Use</a>

          <a href="#" className="underline hover:text-gray-300">Privacy</a>
          <a href="#" className="underline hover:text-gray-300">Cookie Preferences</a>
          <a href="#" className="underline hover:text-gray-300">Corporate Information</a>
          <a href="#" className="underline hover:text-gray-300">Contact Us</a>

          <a href="#" className="underline hover:text-gray-300">Speed Test</a>
          <a href="#" className="underline hover:text-gray-300">Legal Notices</a>
          <a href="#" className="underline hover:text-gray-300">Only on Netflix</a>
        </div>

        <div className="mt-8">
          <select
            className="bg-black border border-gray-500 text-white
                       py-2 px-4 pr-16 rounded"
          >
            <option className="text-black">English</option>
            <option className="text-black">हिंदी</option>
          </select>
        </div>

        <div className="mt-6 text-sm">
          <p className="mb-3">Netflix India</p>
          <p className="text-xs text-gray-500">
            This page is protected by Google reCAPTCHA to ensure you're not a bot.{" "}
            <span className="text-blue-500 underline cursor-pointer">
              Learn more
            </span>.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
