import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "Ayesha Rahman",
    role: "Frontend Developer",
    review:
      "Prixora helped me land my first job. The project-based learning approach was amazing!",
  },
  {
    id: 2,
    name: "Mahin Hasan",
    role: "Data Analyst",
    review:
      "The instructors were supportive and the course content was practical and easy to follow.",
  },
  {
    id: 3,
    name: "Nafisa Islam",
    role: "AI Enthusiast",
    review:
      "One of the best learning platforms I've used. Highly recommended for beginners and professionals.",
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-violet-700 font-semibold uppercase tracking-widest">
            Testimonials
          </span>

          <h2 className="text-4xl lg:text-5xl font-bold mt-4">
            What Our Students Say
          </h2>

          <p className="text-slate-500 mt-5 max-w-2xl mx-auto">
            Thousands of learners trust Prixora to build their careers.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-slate-50 rounded-3xl p-8 shadow hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="flex text-yellow-400 mb-5 gap-1">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>

              <p className="text-slate-600 leading-7">
                "{item.review}"
              </p>

              <div className="mt-8 flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-violet-700 to-cyan-500 flex items-center justify-center text-white font-bold text-lg">
                  {item.name.charAt(0)}
                </div>

                <div>
                  <h3 className="font-bold">{item.name}</h3>
                  <p className="text-slate-500 text-sm">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;