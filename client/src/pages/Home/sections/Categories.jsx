import {
  FaCode,
  FaRobot,
  FaChartLine,
  FaPalette,
  FaMobileAlt,
  FaBullhorn,
} from "react-icons/fa";

const categories = [
  {
    icon: <FaCode size={38} />,
    title: "Programming",
    courses: "120+ Courses",
  },
  {
    icon: <FaRobot size={38} />,
    title: "Artificial Intelligence",
    courses: "35+ Courses",
  },
  {
    icon: <FaChartLine size={38} />,
    title: "Data Science",
    courses: "42+ Courses",
  },
  {
    icon: <FaMobileAlt size={38} />,
    title: "App Development",
    courses: "28+ Courses",
  },
  {
    icon: <FaPalette size={38} />,
    title: "UI/UX Design",
    courses: "19+ Courses",
  },
  {
    icon: <FaBullhorn size={38} />,
    title: "Digital Marketing",
    courses: "30+ Courses",
  },
];

const Categories = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-violet-700 font-semibold uppercase tracking-widest">
            Categories
          </span>

          <h2 className="text-4xl lg:text-5xl font-bold mt-4">
            Browse by Category
          </h2>

          <p className="text-slate-500 mt-5 max-w-2xl mx-auto">
            Choose your favorite learning path and start building
            your career with industry-ready skills.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl p-8 shadow hover:shadow-2xl transition duration-300 hover:-translate-y-3"
            >
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 flex items-center justify-center text-white mb-6 group-hover:scale-110 transition">
                {category.icon}
              </div>

              <h3 className="text-2xl font-bold">
                {category.title}
              </h3>

              <p className="text-slate-500 mt-3">
                {category.courses}
              </p>

              <button className="mt-8 text-violet-700 font-semibold">
                Explore →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;