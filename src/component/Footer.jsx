
import {
  Film,
  Clapperboard,
  ChevronRight,
  Heart,
  ArrowUpRight,
  MoveUp,
} from "lucide-react";
import {
  FaGithub,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

const Footer = () => {
  const footerLinks = {
    Explore: [
      { label: "Popular Movies", href: "https://www.themoviedb.org/movie" },
      { label: "Top Rated", href: "https://www.themoviedb.org/movie/top-rated" },
      { label: "Trending", href: "https://www.themoviedb.org/trending" },
      { label: "TV Shows", href: "https://www.themoviedb.org/tv" },
    ],
    Categories: [
      { label: "Action", href: "https://www.themoviedb.org/genre/28-action/movie" },
      { label: "Comedy", href: "https://www.themoviedb.org/genre/35-comedy/movie" },
      { label: "Drama", href: "https://www.themoviedb.org/genre/18-drama/movie" },
      { label: "Horror", href: "https://www.themoviedb.org/genre/27-horror/movie" },
    ],
    Company: [
      { label: "About Us", href: "https://www.themoviedb.org/about" },
      { label: "Contact Us", href: "https://www.themoviedb.org/about/our-team" },
      { label: "Privacy Policy", href: "https://www.themoviedb.org/privacy-policy" },
      { label: "Terms of Service", href: "https://www.themoviedb.org/terms-of-use" },
    ],
  };

  const socialLinks = [
    { icon: FaGithub, href: "https://github.com", label: "Github" },
    { icon: FaFacebookF, href: "https://www.facebook.com", label: "Facebook" },
    { icon: FaInstagram, href: "https://www.instagram.com", label: "Instagram" },
    { icon: FaTwitter, href: "https://x.com", label: "X" },
    { icon: FaYoutube, href: "https://www.youtube.com", label: "YouTube" },
  ];

  return (
    <footer className="relative mt-20 overflow-hidden border-t border-white/10 bg-[#080808] text-gray-400">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-8">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5">

          {/* Brand Section */}
          <div className="lg:col-span-2">

            <a href="/" className="mb-5 flex w-fit items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500 shadow-lg shadow-blue-500/20">
                <Film size={25} className="text-white" />
              </div>

              <div>
                <h2 className="text-2xl font-extrabold tracking-wide text-white">
                  Cine<span className="text-blue-500">Verse</span>
                </h2>

                <p className="text-[10px] font-medium uppercase tracking-[3px] text-gray-500">
                  Movies & TV Shows
                </p>
              </div>

            </a>

            <p className="max-w-sm text-sm leading-7 text-gray-500">
              Your ultimate destination for discovering movies and TV shows.
              Explore trending titles, discover new favorites, and keep track
              of the entertainment you love.
            </p>

            {/* Social Links */}
            <div className="mt-7 flex items-center gap-3">

              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-gray-400 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:bg-blue-500 hover:text-white"
                >
                  <Icon size={18} />
                </a>
              ))}

            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>

              <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-white">
                {title}
              </h3>

              <ul className="space-y-4">

                {links.map(({ label, href }) => (
                  <li key={label}>

                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex w-fit items-center gap-2 text-sm transition-colors duration-300 hover:text-blue-500"
                    >
                      <ChevronRight
                        size={14}
                        className="text-blue-500 opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100"
                      />

                      {label}
                    </a>

                  </li>
                ))}

              </ul>
            </div>
          ))}

        </div>

        {/* Newsletter Section */}
        <div className="my-14 flex flex-col items-center justify-between gap-6 rounded-2xl border border-white/10 bg-gradient-to-r from-white/[0.04] to-blue-950/20 p-7 md:flex-row md:p-9">

          <div>

            <div className="mb-2 flex items-center gap-2">
              <Clapperboard size={20} className="text-blue-500" />

              <h3 className="text-lg font-bold text-white">
                Stay in the Loop
              </h3>
            </div>

            <p className="text-sm text-gray-500">
              Discover the latest movies and trending TV shows.
            </p>

          </div>

          <a
            href="/movies"
            className="group flex items-center gap-2 rounded-lg bg-blue-500 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-500/20"
          >
            Explore Movies

            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>

        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-center md:flex-row md:text-left">

          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} CineVerse. All rights reserved.
          </p>

          <p className="flex items-center gap-1.5 text-xs text-gray-500">
            Made with
            <Heart
              size={13}
              className="fill-blue-500 text-blue-500"
            />
            for movie lovers
          </p>

          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }}
            className="group flex items-center gap-2 text-xs text-gray-500 transition-colors hover:text-blue-500"
          >
            Back to top

            <MoveUp
              size={14}
              className="transition-transform group-hover:-translate-y-1"
            />
          </a>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
