const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-6 mt-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        © {new Date().getFullYear()} PRIXORA LMS. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;