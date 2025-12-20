import {} from "react-icons"
import { FiFacebook, FiGithub, FiInstagram, FiMail, FiTwitter } from "react-icons/fi";
import logo from "../images/logo.png"

const Footer=()=>{
    return (
      <>
        <footer className="bg-gray-300 mt-32 relative">
          {/* Newsletter Card */}
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-full max-w-6xl px-6">
            <div className="bg-black grid gap-10 py-10 px-10 grid-cols-[2fr_1fr] rounded-xl shadow-lg">
              <h1 className="text-3xl font-bold text-white leading-snug">
                THIS IS THE BEST SHOPPING PLATFORM FOR BOTH CUSTOMERS AND
                SELLERS
              </h1>

              <form className="flex flex-col gap-3">
                <div className="bg-white flex items-center px-4 py-2 rounded-full">
                  <FiMail className="text-gray-400" size={18} />
                  <input
                    type="email"
                    placeholder="Enter your email..."
                    className="ml-2 w-full focus:outline-none text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-white rounded-full py-2 font-medium hover:bg-gray-200 transition"
                >
                  Subscribe To Newsletter
                </button>
              </form>
            </div>
          </div>

          {/* Footer Content */}
          <div className="max-w-7xl mx-auto pt-40 pb-12 px-6">
            <div className="grid gap-8 grid-cols-[2fr_1fr_1fr_1fr_1fr]">
              {/* Brand */}
              <div>
                <img src={logo} alt="footer logo" className="w-36 mb-4" />
                <p className="text-gray-500 text-sm leading-relaxed">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Laudantium aperiam distinctio quibusdam deserunt.
                </p>

                <div className="flex gap-3 mt-6">
                  <FiTwitter
                    className="bg-white box-content p-2 rounded-full cursor-pointer"
                    size={18}
                  />
                  <FiFacebook
                    className="bg-black box-content text-white p-2 rounded-full cursor-pointer"
                    size={18}
                  />
                  <FiInstagram
                    className="bg-white box-content p-2 rounded-full cursor-pointer"
                    size={18}
                  />
                  <FiGithub
                    className="bg-black box-content text-white p-2 rounded-full cursor-pointer"
                    size={18}
                  />
                </div>
              </div>

              {/* Company */}
              <div>
                <h2 className="font-semibold mb-4">COMPANY</h2>
                <ul className="space-y-2 text-gray-500 text-sm">
                  <li>
                    <a href="/" className="hover:text-black transition">
                      About
                    </a>
                  </li>
                  <li>
                    <a href="/" className="hover:text-black transition">
                      Features
                    </a>
                  </li>
                  <li>
                    <a href="/" className="hover:text-black transition">
                      Trends
                    </a>
                  </li>
                  <li>
                    <a href="/" className="hover:text-black transition">
                      Recommendations
                    </a>
                  </li>
                </ul>
              </div>

              {/* Help */}
              <div>
                <h2 className="font-semibold mb-4">HELP</h2>
                <ul className="space-y-2 text-gray-500 text-sm">
                  <li>
                    <a href="/" className="hover:text-black transition">
                      Support
                    </a>
                  </li>
                  <li>
                    <a href="/" className="hover:text-black transition">
                      Contact
                    </a>
                  </li>
                  <li>
                    <a href="/" className="hover:text-black transition">
                      Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a href="/" className="hover:text-black transition">
                      Terms of Service
                    </a>
                  </li>
                </ul>
              </div>

              {/* FAQ */}
              <div>
                <h2 className="font-semibold mb-4">FAQ</h2>
                <ul className="space-y-2 text-gray-500 text-sm">
                  <li>
                    <a href="/" className="hover:text-black transition">
                      Ordering
                    </a>
                  </li>
                  <li>
                    <a href="/" className="hover:text-black transition">
                      Shipping
                    </a>
                  </li>
                  <li>
                    <a href="/" className="hover:text-black transition">
                      Returns
                    </a>
                  </li>
                  <li>
                    <a href="/" className="hover:text-black transition">
                      Payments
                    </a>
                  </li>
                </ul>
              </div>

              {/* Resources */}
              <div>
                <h2 className="font-semibold mb-4">RESOURCES</h2>
                <ul className="space-y-2 text-gray-500 text-sm">
                  <li>
                    <a href="/" className="hover:text-black transition">
                      Blog
                    </a>
                  </li>
                  <li>
                    <a href="/" className="hover:text-black transition">
                      Docs
                    </a>
                  </li>
                  <li>
                    <a href="/" className="hover:text-black transition">
                      API
                    </a>
                  </li>
                  <li>
                    <a href="/" className="hover:text-black transition">
                      Community
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </footer>
      </>
    );
}

export default Footer