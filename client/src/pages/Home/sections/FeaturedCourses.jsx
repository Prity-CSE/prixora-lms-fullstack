import CourseCard from "../../../components/CourseCard";
import courses from "../../../data/courses";

const FeaturedCourses = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <span className="text-violet-700 font-semibold uppercase">
            Featured Courses
          </span>

          <h2 className="text-5xl font-bold mt-4">
            Explore Our Best Courses
          </h2>

          <p className="text-slate-500 mt-4">
            Learn from industry experts through hands-on projects.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeaturedCourses;