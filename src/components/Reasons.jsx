import { LuMonitorPlay } from "react-icons/lu";
import { FaCloudDownloadAlt } from "react-icons/fa";
import { GiWatchtower } from "react-icons/gi";
import { RiStarSmileLine } from "react-icons/ri";

function Reasons() {
  const reasons = [
    {
      title: "Enjoy on your TV",
      detail:
        "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
      icon: <LuMonitorPlay />,
    },
    {
      title: "Download your series to watch offline",
      detail:
        "Save your favorites easily and always have something to watch.",
      icon: <FaCloudDownloadAlt />,
    },
    {
      title: "Watch everywhere",
      detail:
        "Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.",
      icon: <GiWatchtower />,
    },
    {
      title: "Create profiles for children",
      detail:
        "Send children on adventures with their favorite characters in a space made just for them.",
      icon: <RiStarSmileLine />,
    },
  ];

  return (
    <div className="py-12 px-12">

      <h2 className="text-2xl font-semibold mb-8">
        More reasons to join
      </h2>

      <div className="flex gap-6">
        {reasons.map((reason, index) => (
          <div
            key={index}
            className="relative w-[290px] h-[330px] rounded-2xl p-6
                       bg-gradient-to-b from-[#0f172a] to-black
                       border border-white/10
                       transition-all duration-300
                       hover:scale-[1.03] hover:border-white/20"
          >
            <h3 className="text-[20px] font-semibold mb-4">
              {reason.title}
            </h3>

            <p className="text-gray-400 text-[15px] leading-relaxed">
              {reason.detail}
            </p>

            <div className="absolute bottom-5 right-6 text-6xl text-white/20">
              {reason.icon}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Reasons;
