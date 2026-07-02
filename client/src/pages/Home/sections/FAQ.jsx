import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

const faqs = [
  {
    question: "Do I get a certificate after completing a course?",
    answer:
      "Yes. Every eligible course includes a professional certificate after successful completion.",
  },
  {
    question: "Can I access courses anytime?",
    answer:
      "Yes. Once enrolled, you'll have lifetime access unless mentioned otherwise.",
  },
  {
    question: "Are the courses beginner friendly?",
    answer:
      "Absolutely. We offer courses from beginner to advanced level.",
  },
  {
    question: "Will I work on real projects?",
    answer:
      "Yes. Most courses include practical projects that you can add to your portfolio.",
  },
];

const FAQ = () => {
  const [active, setActive] = useState(null);

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-6">

        <div className="text-center mb-16">

          <span className="text-violet-700 uppercase font-semibold tracking-widest">
            FAQ
          </span>

          <h2 className="text-4xl lg:text-5xl font-bold mt-4">
            Frequently Asked Questions
          </h2>

        </div>

        <div className="space-y-5">

          {faqs.map((faq, index) => (

            <div
              key={index}
              className="bg-white rounded-2xl shadow p-6"
            >

              <button
                onClick={() =>
                  setActive(active === index ? null : index)
                }
                className="w-full flex justify-between items-center"
              >

                <span className="text-lg font-semibold text-left">
                  {faq.question}
                </span>

                <FaChevronDown
                  className={`transition ${
                    active === index ? "rotate-180" : ""
                  }`}
                />

              </button>

              {active === index && (

                <p className="mt-5 text-slate-600 leading-7">
                  {faq.answer}
                </p>

              )}

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default FAQ;