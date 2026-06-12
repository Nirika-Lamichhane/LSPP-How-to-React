interface NavLink{
    id : number;
    label : string;
    href : string;
}

const navlinks: NavLink[] = [
    {id: 1, label: 'Curriculum', href: '#curriculum'},
    {id: 2, label: 'Playground', href: '#playground'},
    {id: 3, label: 'Concepts', href: '#concepts'},
    {id: 4, label: 'Quiz', href: '#quiz'},
    {id: 5, label: 'Pricing', href: '#pricing'},

]

export const Navbar = () => (
  <nav
    className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between border-b border-white/10 bg-slate-950/90 px-6 py-4 text-slate-100 backdrop-blur-md sm:px-10"
    style={{ fontFamily: '"Syne Mono", monospace' }}
  >
    <div className="text-[1.4rem] font-semibold tracking-wide text-white">
      LSPP<span className="text-cyan-400">React.js</span>
    </div>
    <ul className="flex gap-8 list-none">
      {navlinks.map(({ label, href }) => (
        <li key={href}>
          <a
            href={href}
            className="text-sm text-slate-300 no-underline transition-colors duration-200 hover:text-white"
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
    <button className="rounded-full border-none bg-cyan-400 px-5 py-2 text-sm font-medium text-slate-950 cursor-pointer transition-opacity duration-200 hover:opacity-90">
      Get Started →
    </button>
  </nav>
);

