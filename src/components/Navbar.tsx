import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronDown, Menu, X, GraduationCap } from 'lucide-react';
import { navigation } from '../data/navigation';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  const close = () => {
    setOpen(false);
    setExpanded(null);
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="hidden bg-[#172554] text-xs text-white md:block">
        <div className="container-page flex justify-between py-2">
          <span>Admissions are open — begin your journey with us</span>
          <div className="flex gap-5">
            <Link to="/admissions">Online Admission</Link>
            <Link to="/parent-corner">Parent Login</Link>
            <Link to="/student-corner">Student Login</Link>
          </div>
        </div>
      </div>
      <div className="container-page flex min-h-[76px] items-center justify-between gap-4">
        <Link to="/" onClick={close} className="flex items-center gap-3">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-orange-500 text-white">
            <GraduationCap size={27} />
          </span>
          <span>
            <b className="block text-lg leading-tight text-[#172554]">RAYNOTT</b>
            <small className="block text-[10px] font-bold tracking-[.13em] text-slate-500">
              INTERNATIONAL SCHOOL
            </small>
            <small className="hidden text-[10px] text-slate-500 sm:block">
              Inspiring Young Minds. Building Global Leaders.
            </small>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navigation.map(item => (
            <div key={item.label} className="group relative">
              {item.path ? (
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-3 text-[13px] font-semibold hover:bg-violet-50 hover:text-orange-600 ${
                      isActive ? 'text-orange-600' : 'text-[#172554]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ) : (
                <button className="flex items-center gap-1 rounded-lg px-3 py-3 text-[13px] font-semibold text-[#172554] hover:bg-violet-50">
                  {item.label}
                  <ChevronDown size={14} />
                </button>
              )}
              {item.children && (
                <div className="invisible absolute left-0 top-full min-w-52 translate-y-2 rounded-xl border bg-white p-2 opacity-0 shadow-xl transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  {item.children.map(c => (
                    <Link
                      key={c.path}
                      to={c.path}
                      className="block rounded-lg px-3 py-2.5 text-sm text-slate-600 hover:bg-violet-50 hover:text-orange-600"
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <Link to="/admissions" className="btn-primary hidden !px-5 !py-3 text-sm xl:inline-flex">
          Apply Now
        </Link>
        <button onClick={() => setOpen(!open)} aria-label="Toggle menu" className="p-2 text-[#172554] lg:hidden">
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {open && (
        <nav className="border-t bg-white px-5 py-3 lg:hidden">
          {navigation.map(item => (
            <div key={item.label} className="border-b last:border-0">
              {item.path ? (
                <Link to={item.path} onClick={close} className="block py-3 font-semibold text-[#172554]">
                  {item.label}
                </Link>
              ) : (
                <>
                  <button
                    onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                    className="flex w-full justify-between py-3 font-semibold text-[#172554]"
                  >
                    {item.label}
                    <ChevronDown size={16} />
                  </button>
                  {expanded === item.label && (
                    <div className="pb-3 pl-4">
                      {item.children?.map(c => (
                        <Link key={c.path} to={c.path} onClick={close} className="block py-2 text-sm text-slate-600">
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
          <Link to="/admissions" onClick={close} className="btn-primary mt-4 w-full">
            Apply Now
          </Link>
        </nav>
      )}
    </header>
  );
}