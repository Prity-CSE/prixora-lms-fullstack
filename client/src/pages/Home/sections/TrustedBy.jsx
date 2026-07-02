const TrustedBy = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-gray-500 font-medium mb-8">
          Trusted by thousands of learners
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="bg-slate-100 rounded-xl py-6 font-bold">
            10K+ Students
          </div>

          <div className="bg-slate-100 rounded-xl py-6 font-bold">
            150+ Courses
          </div>

          <div className="bg-slate-100 rounded-xl py-6 font-bold">
            25+ Instructors
          </div>

          <div className="bg-slate-100 rounded-xl py-6 font-bold">
            4.9 Rating
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;