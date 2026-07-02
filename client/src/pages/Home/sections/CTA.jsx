import { FaArrowRight } from "react-icons/fa";

const CTA = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-violet-700 via-purple-700 to-cyan-600 px-8 py-20 lg:px-20 text-center shadow-2xl">

          {/* Background Blur */}
          <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-white/10 blur-3xl"></div>
          <div className="absolute -bottom-24 -right-20 h-80 w-80 rounded-full bg-cyan-300/20 blur-3xl"></div>

          {/* Badge */}
          <span className="inline-flex items-center rounded-full bg-white/20 px-5 py-2 text-sm font-semibold text-white backdrop-blur-md">
            🚀 Join the Future of Learning
          </span>

          {/* Heading */}
          <h2 className="mt-8 text-4xl font-extrabold leading-tight text-white lg:text-6xl">
            Ready to Start
            <br />
            Your Learning Journey?
          </h2>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-violet-100">
            Learn from expert instructors, build real-world projects,
            earn certificates and take your career to the next level
            with Prixora.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col justify-center gap-5 sm:flex-row">

            <button className="flex items-center justify-center gap-3 rounded-xl bg-white px-8 py-4 font-bold text-violet-700 transition hover:scale-105 hover:shadow-xl">
              Start Learning
              <FaArrowRight />
            </button>

            <button className="rounded-xl border border-white/40 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-md transition hover:bg-white hover:text-violet-700">
              Explore Courses
            </button>

          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 gap-8 text-white md:grid-cols-4">

            <div>
              <h3 className="text-4xl font-bold">10K+</h3>
              <p className="mt-2 text-violet-100">
                Students
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold">150+</h3>
              <p className="mt-2 text-violet-100">
                Courses
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold">25+</h3>
              <p className="mt-2 text-violet-100">
                Mentors
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold">4.9★</h3>
              <p className="mt-2 text-violet-100">
                Student Rating
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default CTA;