import { Mail, MapPin, Phone, Globe } from "lucide-react";
import { Link } from "react-router";

function Footer() {
  return (
    <footer className="mt-12 border-t border-[#D5CEA3]/10 bg-[#130d08]">
      <div className="wh-shell py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-[1.1fr_0.9fr_0.9fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/willow-logo.png"
                alt="Willow Haven logo"
                className="h-16 w-16 scale-175 object-contain md:h-20 md:w-20"
              />
              <div>
                <p className="wh-serif text-2xl text-[#E5E5CB]">Willow Haven</p>
                <p className="text-[11px] uppercase tracking-[0.28em] text-[#D5CEA3]/65">
                  Sanctuary for Rest &amp; Renewal
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-sm text-sm leading-8 text-[#E5E5CB]/68">
              Willow Haven is a wellness sanctuary devoted to
              stillness, mindful rituals, gentle healing, and beautifully
              intentional renewal.
            </p>
          </div>

          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.24em] text-[#D5CEA3]/72">
              Explore
            </p>
            <div className="flex flex-col gap-3 text-sm text-[#E5E5CB]/72">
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
                Sanctuary Journal
              </Link>
            </div>
          </div>

          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.24em] text-[#D5CEA3]/72">
              Contact
            </p>
            <div className="space-y-4 text-sm text-[#E5E5CB]/72">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#D5CEA3]" />
                <span>Inspired by the calm of Bali, rooted in Indonesia</span>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-[#D5CEA3]" />
                <span>willowhaven@mail.com</span>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-[#D5CEA3]" />
                <span>+62 812 3456 7890</span>
              </div>
              <div className="flex items-start gap-3">
                <Globe className="mt-1 h-4 w-4 shrink-0 text-[#D5CEA3]" />
                <span>@willowhaven.wellness</span>
              </div>
            </div>
          </div>

          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.24em] text-[#D5CEA3]/72">
              A Gentle Note
            </p>
            <p className="wh-serif text-2xl leading-relaxed text-[#E5E5CB]">
              Restoring stillness,
              <br />
              honoring ritual,
              <br />
              renewing the soul.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#D5CEA3]/10 pt-6 text-sm text-[#E5E5CB]/52 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Willow Haven. All rights reserved.</p>
          <p>Created for slow living, quiet beauty, and intentional care.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;