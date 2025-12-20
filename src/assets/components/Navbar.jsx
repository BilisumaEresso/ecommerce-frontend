import { NavLink } from "react-router-dom";
import logo from "../images/logo.png";
import { FiSearch, FiShoppingCart, FiUser } from "react-icons/fi";
import { Sparkle, Sparkles } from "lucide-react";

function Navbar() {
  return (
    <nav className="h-16 bg-background border-b pb-3 border-b-gray-200 flex mt-4 mx-4 px-2 items-center">
      <div className="max-w-7xl mx-auto w-full px-4 flex justify-between items-center">
        <div>
          <NavLink to="/">
            <img className="w-30" src={logo} alt="logo picture" />
          </NavLink>
        </div>
        <div className="flex gap-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "bg-gray-200 decoration-0 hover:decoration-0 hover:bg-gray-300 p-1.5 rounded-md "
                : "hover:bg-gray-100 p-1.5 rounded-md"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/ai-recommendation"
            className={({ isActive }) =>
              isActive
                ? "bg-gray-200 decoration-0 gap-1 flex flex-row hover:decoration-0 hover:bg-gray-300 p-1.5 rounded-md "
                : "hover:bg-gray-100 flex flex-row p-1.5 rounded-md"
            }
          >
            <Sparkles
              size={20}
              strokeWidth={2}
              className="text-purple-400 animate-pulse drop-shadow-[0_0_6px_rgba(128,0,255,0.7)]"
            />

            <span>AI Picks</span>
          </NavLink>
          <NavLink
            to="/trends"
            className={({ isActive }) =>
              isActive
                ? "bg-gray-200 decoration-0 hover:decoration-0 hover:bg-gray-300 p-1.5 rounded-md "
                : "hover:bg-gray-100 p-1.5 rounded-md"
            }
          >
            Trending Products
          </NavLink>

          <NavLink
            to="/latest"
            className={({ isActive }) =>
              `
            relative
             px-2 py-1
         transition-transform
              duration-200 ease-in-out
              ${
                isActive
                  ? "bg-gray-200 transition-colors decoration-0 hover:decoration-0 hover:bg-gray-300 p-1.5 rounded-md "
                  : "hover:bg-gray-100 p-1.5 rounded-md"
              }
                `
            }
          >
            New Arrivals
          </NavLink>
        </div>
        <form className="bg-neutral-200 py-2 rounded-4xl justify-between  flex">
          <button>
            <FiSearch className="text-gray-400  align-middle m-2" size={20} />
          </button>
          <input
            className="font-medium border-0 ml-1 focus:border-0 focus:outline-0"
            type="text"
            placeholder="✨ search with AI"
          />
        </form>
        <div className="flex justify-between justify-self-center">
          <NavLink
            className={({ isActive }) =>
              isActive
                ? "mx-4 bg-gray-300 rounded-2xl p-3"
                : "mx-4 bg-gray-100 rounded-2xl p-3"
            }
            to="/cart"
          >
            <FiShoppingCart size={20} />
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive
                ? "mx-4 bg-gray-300 rounded-2xl p-3"
                : "mx-4 bg-gray-100 rounded-2xl p-3"
            }
            to="/profile"
          >
            <FiUser size={20} />
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
