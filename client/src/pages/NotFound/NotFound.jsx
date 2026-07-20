import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-8xl font-black text-violet-700">
        404
      </h1>

      <h2 className="text-3xl font-bold mt-4">
        Page Not Found
      </h2>

      <p className="text-slate-500 mt-3">
        The page you're looking for doesn't exist.
      </p>

      <Link
        to="/"
        className="mt-8 bg-violet-700 text-white px-8 py-4 rounded-xl hover:bg-violet-800 transition"
      >
        Back to Home
      </Link>
    </section>
  );
};

export default NotFound;