import { Link } from "react-router-dom";
import logo from "../images/logo.png";
import { Twitter, Facebook, Instagram, Mail, Github, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

const Footer = () => {
  const { user } = useAuth();

  const handleNewsletter = (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") || "").trim();
    if (!email) {
      toast.error("Please enter an email address");
      return;
    }
    toast.success("Welcome to the inner circle!");
    e.currentTarget.reset();
  };

  const navLinks = [
    {
      title: "Shop",
      roles: ["guest", "buyer", "seller", "admin"],
      links: [
        { name: "All Products", path: "/product" },
        { name: "Trending Now", path: "/trends" },
        { name: "AI Picks", path: "/ai-recommendation" },
      ]
    },
    {
      title: "Sell",
      roles: ["seller", "admin"],
      links: [
        { name: "Seller Dashboard", path: "/seller" },
        { name: "Add a Product", path: "/add-product" },
        { name: "Product Analysis", path: "/seller/analytics" },
      ]
    },
    {
      title: "Platform",
      roles: ["admin"],
      links: [
        { name: "Admin Dashboard", path: "/admin" },
        { name: "User Management", path: "/admin/users" },
        { name: "System Logs", path: "/admin/logs" },
      ]
    },
    {
      title: "Personal",
      roles: ["buyer", "seller", "admin"],
      links: [
        { name: "My Orders", path: "/my-orders" },
        { name: "Wishlist", path: "/wishlist" },
        { name: "Account Details", path: "/profile" },
      ]
    }
  ];

  const filteredNav = navLinks.filter(section =>
    section.roles.includes(user?.role || "guest")
  );

  return (
    <footer className="bg-slate-950 text-white mt-32 border-t border-white/5 overflow-hidden">
      {/* Premium Hero CTA (Newsletter) */}
      <div className="relative pt-20 pb-16 px-4 sm:px-6 lg:px-8 border-b border-white/5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4 leading-[1.1]">
              Built for <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-purple-400">limitless potential</span>
            </h2>
            <p className="text-slate-400 text-lg font-medium">
              Join 10,000+ early adopters and stay ahead with AI-curated trends and direct intent-based commerce.
            </p>
          </div>

          <form
            onSubmit={handleNewsletter}
            className="w-full lg:w-auto flex-shrink-0"
          >
            <div className="glass-dark flex items-center p-2 rounded-[24px] border border-white/10 shadow-2xl focus-within:border-white/20 transition-all min-w-[320px] sm:min-w-[400px]">
              <div className="flex flex-1 items-center gap-3 px-4">
                <Mail className="text-indigo-400" size={20} />
                <input
                  name="email"
                  type="email"
                  placeholder="name@domain.com"
                  className="w-full bg-transparent text-sm font-medium focus:outline-none placeholder:text-slate-500"
                />
              </div>
              <button
                type="submit"
                className="bg-white text-slate-950 px-6 py-3 rounded-[18px] text-sm font-black hover:bg-indigo-50 transition-all active:scale-95 flex items-center gap-2"
              >
                Join
                <ArrowRight size={16} />
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12 lg:gap-8 mb-20">
          {/* Brand Info */}
          <div className="col-span-2 lg:col-span-1 border-b border-white/5 lg:border-none pb-12 lg:pb-0">
            <img src={logo} alt="logo" className="h-15 w-auto mb-8 invert opacity-90" />
            <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8 max-w-xs">
              Experience the next generation of commerce. AI-driven discovery, trend analysis, and a curated marketplace.
            </p>
            <div className="flex items-center gap-4">
              {[Twitter, Facebook, Instagram, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center hover:bg-white/10 transition-all hover:-translate-y-1"
                >
                  <Icon size={18} className="text-slate-400 hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Sections */}
          {filteredNav.map((section, idx) => (
            <div key={idx} className="animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: `${idx * 100}ms` }}>
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-indigo-400 mb-8">
                {section.title}
              </h3>
              <ul className="space-y-5">
                {section.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <Link
                      to={link.path}
                      className="text-slate-400 hover:text-white text-sm font-bold transition-all flex items-center group"
                    >
                      <span className="w-0 group-hover:w-4 transition-all overflow-hidden text-indigo-400 opacity-0 group-hover:opacity-100 flex items-center">
                        <ArrowRight size={12} />
                      </span>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Default Account section if Guest */}
          {user ? null : (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-indigo-400 mb-8">
                Account
              </h3>
              <ul className="space-y-5">
                <li>
                  <Link to="/login" className="text-slate-400 hover:text-white text-sm font-bold transition-all group flex items-center">
                    <span className="w-0 group-hover:w-4 transition-all overflow-hidden text-indigo-400 opacity-0 group-hover:opacity-100 flex items-center">
                      <ArrowRight size={12} />
                    </span>
                    Sign In
                  </Link>
                </li>
                <li>
                  <Link to="/signup" className="text-slate-400 hover:text-white text-sm font-bold transition-all group flex items-center">
                    <span className="w-0 group-hover:w-4 transition-all overflow-hidden text-indigo-400 opacity-0 group-hover:opacity-100 flex items-center">
                      <ArrowRight size={12} />
                    </span>
                    Create Account
                  </Link>
                </li>
              </ul>
            </div>
          )}
        </div>

        {/* Legal & Copyright */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-slate-500 font-bold text-[10px] uppercase tracking-widest">
          <p>© 2026 Bilisuma Eresso . ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-10">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
