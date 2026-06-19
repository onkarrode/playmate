import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <div className="bg-gray-100 mt-10 border-t shadow-inner">
      
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm text-gray-600">

        {/* Logo */}
        <div>
          <h1 className="text-xl font-bold text-gray-800 mb-2">PlayMate</h1>
          <p className="text-xs mt-2">
            © 2026 PlayMate Pvt Ltd <br />
            All Rights Reserved.
          </p>
        </div>

        {/* Company */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-3">Company</h3>

          <Link to="/profile" className="block mb-2 hover:text-blue-500 transition">
            About Us
          </Link>

          <Link to="/search" className="block mb-2 hover:text-blue-500 transition">
            Blogs
          </Link>

          <Link to="/requests" className="block mb-2 hover:text-blue-500 transition">
            Contact
          </Link>

          <Link to="/profile" className="hover:text-blue-500 transition">
            Careers
          </Link>
        </div>

        {/* Social */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-3">Social</h3>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="block mb-2 hover:text-blue-500 transition"
          >
            Instagram
          </a>

          <a
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
            className="block mb-2 hover:text-blue-500 transition"
          >
            Facebook
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="block mb-2 hover:text-blue-500 transition"
          >
            LinkedIn
          </a>

          <a
            href="https://twitter.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-500 transition"
          >
            Twitter
          </a>
        </div>

        {/* Privacy */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-3">Privacy & Terms</h3>

          <Link to="/search" className="block mb-2 hover:text-blue-500 transition">
            FAQs
          </Link>

          <Link to="/profile" className="block mb-2 hover:text-blue-500 transition">
            Privacy Policy
          </Link>

          <Link to="/profile" className="hover:text-blue-500 transition">
            Terms of Service
          </Link>
        </div>
      </div>

      {/* Bottom */}
      <div className="text-center text-xs text-gray-500 pb-4">
        Made with ❤️ by Onkar Rode
      </div>
    </div>
  );
}