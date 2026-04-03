import { Link } from "react-router-dom";
import logo from "../images/logo.png";
import { Twitter, Facebook, Instagram, Mail } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import toast from "react-hot-toast";

const Footer = () => {
  const handleNewsletter = (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") || "").trim();
    if (!email) {
      toast.error("Please enter an email address");
      return;
    }
    toast.success("Thanks — you’re on the list (demo)");
    e.currentTarget.reset();
  };

  return (
    <footer className="bg-slate-50 border-t border-slate-200/80 mt-28 relative">
      {/* Newsletter Card */}
      <div className="absolute -top-24 sm:-top-28 left-1/2 -translate-x-1/2 w-full max-w-6xl px-4 sm:px-6">
        <div className="bg-slate-900 grid gap-8 py-10 px-6 md:grid-cols-[2fr_1fr] rounded-2xl shadow-xl border border-slate-800">
          <h2 className="text-2xl md:text-3xl font-bold text-white leading-snug tracking-tight">
            Built for buyers and sellers—with trends and AI discovery
          </h2>

          <form
            onSubmit={handleNewsletter}
            className="flex flex-col gap-3 md:justify-end"
          >
            <div className="bg-white flex items-center px-4 py-2.5 rounded-full border border-slate-200">
              <Mail className="text-slate-400 shrink-0" size={18} />
              <input
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Email for updates…"
                className="ml-2 w-full focus:outline-none text-sm text-slate-900 placeholder:text-slate-400"
              />
            </div>

            <button
              type="submit"
              className="bg-white text-slate-900 rounded-full py-2.5 text-sm font-semibold hover:bg-slate-100 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Footer Content */}
      <div className="max-w-7xl mx-auto pt-40 sm:pt-44 pb-12 px-6 md:px-4">
        <div className="grid gap-10 md:grid-cols-1 lg:grid-cols-5">
          {/* Brand */}
          <div className="flex justify-center flex-col md:justify-end lg:col-span-1">
            <img
              src={logo}
              alt=""
              className="h-10 w-auto max-w-[180px] object-contain mb-4 self-center md:self-start"
            />
            <p className="text-slate-600 text-sm text-center md:text-left leading-relaxed">
              A streamlined storefront for discovery, trends, and checkout—
              tuned for real products and fast iteration.
            </p>

            <div className="flex self-center gap-3 mt-6">
              <Twitter
                className="bg-white p-2 rounded-full cursor-pointer hover:bg-gray-100 transition"
                size={35}
              />
              <Facebook
                className="bg-black p-2 rounded-full cursor-pointer text-white hover:bg-gray-800 transition"
                size={35}
              />
              <Instagram
                className="bg-white p-2 rounded-full cursor-pointer hover:bg-gray-100 transition"
                size={35}
              />
              <FiGithub
                className="bg-black p-2 rounded-full cursor-pointer text-white hover:bg-gray-800 transition"
                size={35}
              />
            </div>
          </div>

          {/* Company */}
          <div>
            <h2 className="font-semibold text-slate-900 mb-4 text-sm tracking-wide uppercase">
              Shop
            </h2>
            <ul className="space-y-2 text-slate-600 text-sm">
              <li>
                <Link to="/product" className="hover:text-slate-900 transition-colors">
                  All products
                </Link>
              </li>
              <li>
                <Link to="/trends" className="hover:text-slate-900 transition-colors">
                  Trending
                </Link>
              </li>
              <li>
                <Link
                  to="/ai-recommendation"
                  className="hover:text-slate-900 transition-colors"
                >
                  AI picks
                </Link>
              </li>
              <li>
                <Link to="/my-orders" className="hover:text-slate-900 transition-colors">
                  Orders
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold text-slate-900 mb-4 text-sm tracking-wide uppercase">
              Sell
            </h2>
            <ul className="space-y-2 text-slate-600 text-sm">
              <li>
                <Link to="/seller" className="hover:text-slate-900 transition-colors">
                  Seller dashboard
                </Link>
              </li>
              <li>
                <Link to="/add-product" className="hover:text-slate-900 transition-colors">
                  Add a product
                </Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-slate-900 transition-colors">
                  Categories
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold text-slate-900 mb-4 text-sm tracking-wide uppercase">
              Account
            </h2>
            <ul className="space-y-2 text-slate-600 text-sm">
              <li>
                <Link to="/login" className="hover:text-slate-900 transition-colors">
                  Sign in
                </Link>
              </li>
              <li>
                <Link to="/signup" className="hover:text-slate-900 transition-colors">
                  Create account
                </Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-slate-900 transition-colors">
                  Profile
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold text-slate-900 mb-4 text-sm tracking-wide uppercase">
              Admin
            </h2>
            <ul className="space-y-2 text-slate-600 text-sm">
              <li>
                <Link to="/admin" className="hover:text-slate-900 transition-colors">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
