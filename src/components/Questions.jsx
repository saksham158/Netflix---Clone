import React, { useState } from "react";
import { RxPlus } from "react-icons/rx";

function Questions() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const questionAns = [
    {
      question: "What is Netflix?",
      answer:
        "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices.",
    },
    {
      question: "How much does Netflix cost?",
      answer:
        "Watch Netflix on your smartphone, tablet, smart TV, laptop, or streaming device for a fixed monthly fee. Plans vary by region.",
    },
    {
      question: "Where can I watch?",
      answer:
        "Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web or on any device that supports the Netflix app.",
    },
    {
      question: "How do I cancel?",
      answer:
        "Netflix is flexible. There are no contracts and no commitments. You can easily cancel your account online anytime.",
    },
    {
      question: "Is Netflix good for kids?",
      answer:
        "Netflix has an extensive library of kids’ TV shows and movies, along with parental controls for a safer viewing experience.",
    },
  ];

  return (
    <div className="py-20 bg-black">
      <div className="max-w-5xl mx-auto px-6">

        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-white">
          Frequently Asked Questions
        </h2>

        <div className="space-y-3">
          {questionAns.map((item, index) => (
            <div key={index}>
              {/* Question */}
              <div
                onClick={() => toggle(index)}
                className="bg-[#2d2d2d] px-6 py-5 flex justify-between items-center
                           cursor-pointer hover:bg-[#414141]
                           transition-colors duration-300"
              >
                <p className="text-lg md:text-xl font-medium text-white">
                  {item.question}
                </p>

                <span
                  className={`text-3xl text-white transform transition-transform duration-300
                  ${activeIndex === index ? "rotate-45" : ""}`}
                >
                  <RxPlus />
                </span>
              </div>

              <div
                className={`bg-[#2d2d2d] overflow-hidden transition-all duration-500
                ${
                  activeIndex === index
                    ? "max-h-[400px] opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <p className="px-6 py-5 text-gray-300 text-lg leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Questions;
