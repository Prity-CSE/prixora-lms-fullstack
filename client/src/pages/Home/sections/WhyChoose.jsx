import {
  FaLaptopCode,
  FaCertificate,
  FaUserGraduate,
  FaHeadset,
} from "react-icons/fa";

const features = [
  {
    icon: <FaLaptopCode size={34} />,
    title: "Project-Based Learning",
    description:
      "Build real-world projects that strengthen your portfolio and practical skills.",
  },
  {
    icon: <FaCertificate size={34} />,
    title: "Industry Certificates",
    description:
      "Receive professional certificates after completing your courses.",
  },
  {
    icon: <FaUserGraduate size={34} />,
    title: "Expert Mentors",
    description:
      "Learn directly from experienced instructors and industry professionals.",
  },
  {
    icon: <FaHeadset size={34} />,
    title: "Lifetime Support",
    description:
      "Get continuous support through our community and dedicated mentors.",
  },
];

const WhyChoose = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-violet-700 uppercase font-semibold tracking-widest">
            Why Choose Prixora
          </span>

          <h2 className="text-4xl lg:text-5xl font-bold mt-4">
            Learn Smarter. Build Faster.
          </h2>

          <p className="text-slate-500 mt-5 max-w-2xl mx-auto">
            Everything you need to build your career with confidence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-violet-700 to-cyan-500 text-white flex items-center justify-center mb-6">
                {feature.icon}
              </div>

              <h3 className="text-xl font-bold mb-4">
                {feature.title}
              </h3>

              <p className="text-slate-500 leading-7">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;