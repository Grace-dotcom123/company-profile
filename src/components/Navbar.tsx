import { Link, useNavigate } from "react-router";
import { useAuth } from "../stores/useAuth";

function Navbar() {
  const user = useAuth((state) => state.user);
  const logout = useAuth((state) => state.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-[#D5CEA3]/10 bg-[#1A120B]/88 backdrop-blur-xl">
      <div className="wh-shell">
        <div className="flex min-h-[78px] flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between lg:py-0">
          <Link to="/" className="flex items-center gap-4">
            <img
              src="/willow-logo.png"
              alt="Willow Haven logo"
              className="h-16 w-16 scale-150 object-contain md:h-20 md:w-20"
            />
            <div className="flex flex-col justify-center">
              <p className="wh-serif text-xl leading-none text-[#E5E5CB] md:text-2xl">
                Willow Haven
              </p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.28em] text-[#D5CEA3]/70 md:text-[11px]">
                Sanctuary for Rest &amp; Renewal
              </p>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-6 text-sm text-[#E5E5CB]/80">
            <Link to="/" className="transition hover:text-[#D5CEA3]">
              Home
            </Link>
            <Link to="/about" className="transition hover:text-[#D5CEA3]">
              Our Story
            </Link>
            <Link to="/services" className="transition hover:text-[#D5CEA3]">
              Rituals
            </Link>
            <Link to="/teams" className="transition hover:text-[#D5CEA3]">
              Keepers of Calm
            </Link>
            <Link to="/blogs" className="transition hover:text-[#D5CEA3]">
              Journal
            </Link>
            <Link to="/create" className="transition hover:text-[#D5CEA3]">
              Write
            </Link>

            {user ? (
              <button
                onClick={handleLogout}
                className="transition hover:text-[#D5CEA3]"
              >
                Logout
              </button>
            ) : (
              <Link to="/login" className="transition hover:text-[#D5CEA3]">
                Login
              </Link>
            )}
          </div>

          <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-[#E5E5CB]/80 lg:hidden">
            <Link to="/" className="transition hover:text-[#D5CEA3]">
              Home
            </Link>
            <Link to="/about" className="transition hover:text-[#D5CEA3]">
              Story
            </Link>
            <Link to="/services" className="transition hover:text-[#D5CEA3]">
              Rituals
            </Link>
            <Link to="/teams" className="transition hover:text-[#D5CEA3]">
              People
            </Link>
            <Link to="/blogs" className="transition hover:text-[#D5CEA3]">
              Journal
            </Link>
            <Link to="/create" className="transition hover:text-[#D5CEA3]">
              Write
            </Link>

            {user ? (
              <button
                onClick={handleLogout}
                className="transition hover:text-[#D5CEA3]"
              >
                Logout
              </button>
            ) : (
              <Link to="/login" className="transition hover:text-[#D5CEA3]">
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;