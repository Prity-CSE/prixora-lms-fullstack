const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-violet-50 via-white to-cyan-50">
      {/* Background Blur */}
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-violet-300/30 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-cyan-300/30 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Side */}
        <div>
          <span className="inline-flex items-center gap-2 bg-violet-100 text-violet-700 px-4 py-2 rounded-full font-semibold text-sm">
            🚀 Trusted by 10,000+ Learners
          </span>

          <h1 className="mt-8 text-5xl lg:text-7xl font-extrabold leading-tight text-slate-900">
            Learn
            <span className="block text-violet-700">
              Without Limits
            </span>
          </h1>

          <p className="mt-8 text-lg leading-8 text-slate-600 max-w-xl">
            Build real-world skills in Programming, Artificial Intelligence,
            Data Science, Web Development and Digital Marketing through
            project-based learning.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-5 mt-10">
            <button className="px-8 py-4 rounded-xl bg-violet-700 text-white font-semibold shadow-lg hover:bg-violet-800 hover:-translate-y-1 transition-all duration-300">
              Get Started
            </button>

            <button className="px-8 py-4 rounded-xl border-2 border-slate-300 font-semibold hover:border-violet-700 hover:text-violet-700 hover:-translate-y-1 transition-all duration-300 bg-white">
              Explore Courses
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mt-14">
            <div>
              <h2 className="text-3xl font-bold text-violet-700">
                10K+
              </h2>
              <p className="text-slate-500 mt-2">
                Students
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-violet-700">
                150+
              </h2>
              <p className="text-slate-500 mt-2">
                Courses
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-violet-700">
                25+
              </h2>
              <p className="text-slate-500 mt-2">
                Instructors
              </p>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="relative flex justify-center">

          {/* Floating Card 1 */}
          <div className="absolute -top-6 -left-8 bg-white rounded-2xl shadow-xl p-4 hidden lg:block">
            <p className="text-sm text-slate-500">
              Active Students
            </p>

            <h3 className="text-2xl font-bold text-violet-700">
              +2,540
            </h3>
          </div>

          {/* Floating Card 2 */}
          <div className="absolute -bottom-8 -right-8 bg-white rounded-2xl shadow-xl p-4 hidden lg:block">
            <p className="text-sm text-slate-500">
              Course Completion
            </p>

            <h3 className="text-2xl font-bold text-green-600">
              95%
            </h3>
          </div>

          {/* Dashboard */}
          <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden hover:-translate-y-2 transition-all duration-300">

            {/* Header */}
            <div className="bg-gradient-to-r from-violet-700 to-cyan-500 text-white p-8">
              <h2 className="text-2xl font-bold">
                PRIXORA Dashboard
              </h2>

              <p className="mt-2 text-violet-100">
                Your Learning Progress
              </p>
            </div>

            {/* Body */}
            <div className="p-6 space-y-5">

              <div className="bg-slate-100 rounded-xl p-4">
                <div className="flex justify-between mb-2">
                  <span className="font-medium">
                    React Masterclass
                  </span>

                  <span className="font-semibold text-violet-700">
                    82%
                  </span>
                </div>

                <div className="h-2 bg-slate-300 rounded-full overflow-hidden">
                  <div className="h-full w-[82%] bg-violet-700 rounded-full"></div>
                </div>
              </div>

              <div className="flex justify-between bg-slate-100 rounded-xl p-4">
                <span>Total Courses</span>
                <span className="font-bold">
                  158
                </span>
              </div>

              <div className="flex justify-between bg-slate-100 rounded-xl p-4">
                <span>Certificates</span>
                <span className="font-bold">
                  37
                </span>
              </div>

              <div className="flex justify-between bg-slate-100 rounded-xl p-4">
                <span>Learning Hours</span>
                <span className="font-bold">
                  428 hrs
                </span>
              </div>

              <button className="w-full py-3 rounded-xl bg-violet-700 text-white font-semibold hover:bg-violet-800 transition">
                Continue Learning
              </button>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;