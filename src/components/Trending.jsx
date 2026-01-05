import trend1 from "../assets/trend1.webp";
import trend2 from "../assets/trend2.webp";
import trend3 from "../assets/trend3.webp";
import trend4 from "../assets/trend4.webp";
import trend5 from "../assets/trend5.webp";
import trend6 from "../assets/trend6.webp";
import trend7 from "../assets/trend7.webp";
import trend8 from "../assets/trend8.webp";
import trend9 from "../assets/trend9.webp";
import trend10 from "../assets/trend10.webp";

function Trends() {
  const movies = [
    trend1, trend2, trend3, trend4, trend5,
    trend6, trend7, trend8, trend9, trend10,
  ];

  return (
    <div className="py-8">
      <h2 className="text-xl font-semibold mb-4 px-12">
        Trending Now
      </h2>

      <div className="flex gap-4 px-12 overflow-x-scroll hide-scrollbar">
        {movies.map((img, index) => (
          <div
            key={index}
            className="relative min-w-[180px] transition-transform duration-300 hover:scale-110 hover:z-20"
          >

            <span className="absolute -left-8 bottom-4 text-[130px] font-extrabold text-black stroke">
              {index + 1}
            </span>

            <img
              src={img}
              alt=""
              className="rounded-xl w-full"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Trends;
