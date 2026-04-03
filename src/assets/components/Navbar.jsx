import { NavLink, useNavigate } from "react-router-dom";
import { useState, useRef, useEffect, useCallback } from "react";
import logo from "../images/logo.png";
import {
  LogIn,
  Sparkles,
  User,
  ShoppingBag,
  ChevronDown,
  LogOut,
  PlusCircle,
  Layers,
  Package,
  ShoppingBasket,
  TrendingUp,
  Shield,
  Home,
  Menu,
  X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import ProfileSidebar from "./ProfileSidebar";
import { cartAPI } from "../../services/apiHelpers";

const GUEST_NAVIGATION = {
  mainLinks: [
    { to: "/product", label: "Shop", icon: ShoppingBasket },
    { to: "/trends", label: "Trending", icon: TrendingUp },
  ],
  actionLink: { to: "/login", label: "Sign in", icon: LogIn },
};

const ROLE_NAVIGATION = {
  1: {
    mainLinks: [
      { to: "/", label: "Home", icon: Home },
      { to: "/product", label: "Shop", icon: ShoppingBasket },
      { to: "/ai-recommendation", label: "AI Picks", icon: Sparkles },
      { to: "/trends", label: "Trending", icon: TrendingUp },
      { to: "/my-orders", label: "Orders", icon: Package },
    ],
    actionLink: { to: "/cart", label: "Cart", icon: ShoppingBag },
  },
  2: {
    mainLinks: [
      { to: "/seller", label: "Dashboard", icon: Home },
      { to: "/product", label: "Products", icon: Package },
      { to: "/categories", label: "Categories", icon: Layers },
      { to: "/trends", label: "Trends", icon: TrendingUp },
    ],
    actionLink: { to: "/add-product", label: "Add product", icon: PlusCircle },
  },
  3: {
    mainLinks: [
      { to: "/admin", label: "Dashboard", icon: Home },
      { to: "/product", label: "Catalog", icon: Package },
      { to: "/trends", label: "Trends", icon: TrendingUp },
    ],
    actionLink: { to: "/profile", label: "Profile", icon: User },
  },
};

function useClickOutside(callback) {
  const ref = useRef(null);
  const cbRef = useRef(callback);
  cbRef.current = callback;

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        cbRef.current();
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return ref;
}

function Navbar() {
  const { user, logout, isSeller, isAdmin } = useAuth();
  const navigate = useNavigate();

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const dropdownRef = useClickOutside(() => setIsDropdownOpen(false));
  const role = user?.role;
  const { mainLinks, actionLink } = user
    ? ROLE_NAVIGATION[role] || ROLE_NAVIGATION[1]
    : GUEST_NAVIGATION;
  const ActionIcon = actionLink.icon;
  const showCartBadge = user?.role === 1 && actionLink.to === "/cart";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 2);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (user?.role !== 1) {
      setCartCount(0);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const res = await cartAPI.getCart();
        const items = res.data?.cart?.items || [];
        const n = items.reduce((sum, i) => sum + (i.quantity || 0), 0);
        if (!cancelled) setCartCount(n);
      } catch {
        if (!cancelled) setCartCount(0);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [user?.role, user?._id]);

  const handleLogout = () => {
    logout();
    navigate("/login");
    setIsDropdownOpen(false);
    setIsMobileMenuOpen(false);
  };

  const closeMobile = useCallback(() => setIsMobileMenuOpen(false), []);

  const logoTo =
    user?.role === 2
      ? "/seller"
      : user?.role === 3
        ? "/admin"
        : user
          ? "/"
          : "/product";

  const desktopNavClass = ({ isActive }) =>
    [
      "inline-flex h-16 shrink-0 items-center gap-2 border-b-2 px-3 text-sm font-medium tracking-tight transition-colors",
      isActive
        ? "border-slate-900 text-slate-900"
        : "border-transparent text-slate-500 hover:border-slate-200 hover:text-slate-800",
    ].join(" ");

  const mobileNavClass = ({ isActive }) =>
    [
      "flex items-center gap-3 rounded-lg px-3 py-3 text-[15px] font-medium transition-colors",
      isActive ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-100",
    ].join(" ");

  return (
    <>
      <header
        className={[
          "fixed top-0 left-0 right-0 z-50 border-b bg-white transition-[box-shadow,border-color] duration-200",
          scrolled
            ? "border-slate-200 shadow-sm"
            : "border-slate-200/70 shadow-[0_1px_0_0_rgba(15,23,42,0.04)]",
        ].join(" ")}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:gap-6 lg:px-8">
          <NavLink
            to={logoTo}
            className="flex shrink-0 items-center rounded-md outline-none ring-slate-900/10 focus-visible:ring-2 focus-visible:ring-offset-2"
          >
            <img
              className="h-8 w-auto object-contain sm:h-9"
              src={logo}
              alt="Store home"
              width={120}
              height={36}
            />
          </NavLink>

          <nav
            className="hidden min-w-0 flex-1 justify-center md:flex"
            aria-label="Main navigation"
          >
            <div className="flex max-w-full items-stretch overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {mainLinks.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={desktopNavClass}
                  end={to === "/"}
                >
                  <Icon className="size-4 opacity-80" strokeWidth={2} aria-hidden />
                  {label}
                </NavLink>
              ))}
            </div>
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <NavLink
              to={actionLink.to}
              className={({ isActive }) =>
                [
                  "relative hidden items-center gap-2 rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-colors md:inline-flex",
                  "[&_svg]:shrink-0",
                  user
                    ? isActive
                      ? "bg-slate-100 text-slate-900 ring-1 ring-slate-200 [&_svg]:text-slate-900"
                      : "bg-slate-900 text-white hover:bg-slate-800 [&_svg]:text-white"
                    : isActive
                      ? "bg-slate-900 text-white [&_svg]:text-white"
                      : "border border-slate-200 bg-white text-slate-800 shadow-sm hover:border-slate-300 hover:bg-slate-50 [&_svg]:text-slate-800",
                ].join(" ")
              }
            >
              <ActionIcon className="size-[18px]" strokeWidth={2} aria-hidden />
              <span className="whitespace-nowrap">{actionLink.label}</span>
              {showCartBadge && cartCount > 0 ? (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-400 px-1 text-[10px] font-bold tabular-nums text-amber-950 ring-2 ring-white">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              ) : null}
            </NavLink>

            {user ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setIsDropdownOpen((v) => !v)}
                  aria-expanded={isDropdownOpen}
                  aria-haspopup="true"
                  className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white py-1 pl-1 pr-2 outline-none shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
                >
                  <span className="flex size-9 items-center justify-center rounded-full bg-indigo-600 text-xs font-semibold text-white shadow-inner">
                    {user.name?.[0]?.toUpperCase() || "U"}
                  </span>
                  <ChevronDown
                    className={`hidden size-4 text-slate-600 sm:block ${isDropdownOpen ? "rotate-180" : ""} transition-transform`}
                    strokeWidth={2}
                    aria-hidden
                  />
                </button>

                {isDropdownOpen ? (
                  <div
                    className="absolute right-0 mt-1.5 w-60 origin-top-right rounded-xl border border-slate-200/80 bg-white py-1.5 shadow-lg shadow-slate-900/10 ring-1 ring-slate-900/5"
                    role="menu"
                  >
                    <div className="border-b border-slate-100 px-3 py-2.5">
                      <p className="truncate text-sm font-semibold text-slate-900">
                        {user.name}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        {user.email}
                      </p>
                    </div>
                    <div className="p-1">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setIsProfileOpen(true);
                          setIsDropdownOpen(false);
                        }}
                        className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
                      >
                        <User className="size-4" strokeWidth={2} /> Profile
                      </button>
                      {isSeller ? (
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            navigate("/seller");
                            setIsDropdownOpen(false);
                          }}
                          className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
                        >
                          <Package className="size-4" strokeWidth={2} /> Seller
                        </button>
                      ) : null}
                      {isAdmin ? (
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            navigate("/admin");
                            setIsDropdownOpen(false);
                          }}
                          className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
                        >
                          <Shield className="size-4" strokeWidth={2} /> Admin
                        </button>
                      ) : null}
                    </div>
                    <div className="border-t border-slate-100 p-1">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                      >
                        <LogOut className="size-4" strokeWidth={2} /> Log out
                      </button>
                    </div>
                  </div>
                ) : null}
              </div>
            ) : null}

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              className="inline-flex size-10 items-center justify-center rounded-lg text-slate-800 hover:bg-slate-100 md:hidden"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMobileMenuOpen ? (
                <X className="size-6" strokeWidth={2} />
              ) : (
                <Menu className="size-6" strokeWidth={2} />
              )}
            </button>
          </div>
        </div>
      </header>

      {isMobileMenuOpen ? (
        <>
          <button
            type="button"
            className="fixed inset-0 top-16 z-40 bg-slate-900/35 backdrop-blur-[1px] md:hidden"
            aria-label="Close menu"
            onClick={closeMobile}
          />
          <div
            id="mobile-menu"
            className="fixed left-0 right-0 top-16 z-40 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-slate-200 bg-white md:hidden"
          >
            <nav
              className="mx-auto flex max-w-7xl flex-col gap-0.5 px-4 py-4"
              aria-label="Mobile navigation"
            >
              {mainLinks.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={closeMobile}
                  className={mobileNavClass}
                  end={to === "/"}
                >
                  <Icon className="size-5 shrink-0 opacity-90" strokeWidth={2} />
                  {label}
                </NavLink>
              ))}
              <NavLink
                to={actionLink.to}
                onClick={closeMobile}
                className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-3 py-3.5 text-[15px] font-semibold text-white [&_svg]:text-white"
              >
                <ActionIcon className="size-5 shrink-0" strokeWidth={2} />
                {actionLink.label}
                {showCartBadge && cartCount > 0 ? (
                  <span className="rounded-md bg-white/15 px-2 py-0.5 text-xs font-bold tabular-nums">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                ) : null}
              </NavLink>
            </nav>
          </div>
        </>
      ) : null}

      <ProfileSidebar
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
      />
    </>
  );
}

export default Navbar;
