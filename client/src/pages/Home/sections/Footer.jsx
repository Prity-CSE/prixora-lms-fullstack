import {
  FaFacebookF,
  FaLinkedinIn,
  FaGithub,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Logo */}
          <div>
            <h2 className="text-3xl font-extrabold text-violet-400">
              PRIXORA
            </h2>

            <p className="text-slate-400 mt-5 leading-7">
              Learn Beyond Limits. Build real-world skills with expert-led
              courses in Programming, AI, Data Science, and more.
            </p>

            <div className="flex gap-4 mt-8">

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-slate-800 hover:bg-violet-700 transition flex items-center justify-center"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-slate-800 hover:bg-violet-700 transition flex items-center justify-center"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-slate-800 hover:bg-violet-700 transition flex items-center justify-center"
              >
                <FaGithub />
              </a>

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4 text-slate-400">

              <li className="hover:text-violet-400 cursor-pointer transition">
                Home
              </li>

              <li className="hover:text-violet-400 cursor-pointer transition">
                Courses
              </li>

              <li className="hover:text-violet-400 cursor-pointer transition">
                About
              </li>

              <li className="hover:text-violet-400 cursor-pointer transition">
                Contact
              </li>

            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-xl font-semibold mb-6">
              Categories
            </h3>

            <ul className="space-y-4 text-slate-400">

              <li>Programming</li>
              <li>Artificial Intelligence</li>
              <li>Data Science</li>
              <li>Web Development</li>
              <li>Digital Marketing</li>

            </ul>
          </div>

          {/* Contact */}
          <div>

            <h3 className="text-xl font-semibold mb-6">
              Contact
            </h3>

            <div className="space-y-5 text-slate-400">

              <div className="flex items-center gap-3">
                <FaEnvelope className="text-violet-400" />
                <span>support@prixora.com</span>
              </div>

              <div className="flex items-center gap-3">
                <FaPhoneAlt className="text-violet-400" />
                <span>+880 1234-567890</span>
              </div>

              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-violet-400 mt-1" />
                <span>Dhaka, Bangladesh</span>
              </div>

            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="border-t border-slate-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center">

          <p className="text-slate-500 text-center">
            © {new Date().getFullYear()} Prixora LMS. All rights reserved.
          </p>

          <p className="text-slate-500 mt-4 md:mt-0">
            Built with ❤️ using React & Tailwind CSS
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;