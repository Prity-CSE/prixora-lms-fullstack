import { FaStar, FaUsers } from "react-icons/fa";
import { HiClock } from "react-icons/hi";

const CourseCard = ({ course }) => {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

      {/* Thumbnail */}
      <div className="relative h-56 bg-gradient-to-r from-violet-700 to-cyan-500">

        <span className="absolute top-4 left-4 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full">
          Bestseller
        </span>

        <div className="absolute bottom-4 left-4 text-white">
          <p className="text-sm opacity-90">{course.category}</p>
          <h3 className="text-2xl font-bold">
            {course.title}
          </h3>
        </div>

      </div>

      {/* Content */}
      <div className="p-6">

        <div className="flex items-center justify-between mb-5">

          <div className="flex items-center gap-2 text-yellow-500">
            <FaStar />
            <span className="font-semibold">
              {course.rating}
            </span>
          </div>

          <span className="text-slate-500 text-sm">
            {course.level}
          </span>

        </div>

        <div className="space-y-3 text-slate-600">

          <div className="flex items-center gap-2">
            <HiClock />
            {course.duration}
          </div>

          <div className="flex items-center gap-2">
            <FaUsers />
            {course.students}
          </div>

        </div>

        <div className="flex justify-between items-center mt-8">

          <div>

            <p className="text-slate-400 line-through">
              ৳ {course.oldPrice}
            </p>

            <h3 className="text-3xl font-bold text-violet-700">
              ৳ {course.price}
            </h3>

          </div>

          <button className="bg-violet-700 hover:bg-violet-800 text-white px-6 py-3 rounded-xl font-semibold transition">
            Enroll
          </button>

        </div>

      </div>

    </div>
  );
};

export default CourseCard;