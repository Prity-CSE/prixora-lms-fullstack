import { Outlet } from "react-router-dom";

const AuthLayout = () => {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">

      {/* Left Side */}
      <div className="hidden lg:flex bg-gradient-to-br from-violet-700 via-purple-700 to-cyan-600 text-white p-16 flex-col justify-between">

        <div>
          <h1 className="text-5xl font-black">
            PRIXORA
          </h1>

          <p className="mt-6 text-xl text-violet-100 leading-8">
            Learn Beyond Limits.
            Build your future with Programming,
            AI, Data Science and Digital Marketing.
          </p>
        </div>

        <div className="space-y-8">

          <div>
            <h2 className="text-5xl font-bold">
              10K+
            </h2>

            <p>Students Enrolled</p>
          </div>

          <div>
            <h2 className="text-5xl font-bold">
              150+
            </h2>

            <p>Premium Courses</p>
          </div>

          <div>
            <h2 className="text-5xl font-bold">
              25+
            </h2>

            <p>Expert Mentors</p>
          </div>

        </div>

      </div>

      {/* Right Side */}

      <div className="bg-slate-50 flex items-center justify-center p-8">

        <Outlet />

      </div>

    </div>
  );
};

export default AuthLayout;