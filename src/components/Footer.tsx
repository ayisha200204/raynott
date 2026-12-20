import { Link } from 'react-router-dom';
import { Facebook, Instagram, Youtube, MapPin, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#101d43] text-slate-300">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <b className="text-xl text-white">RAYNOTT</b>
          <p className="mt-1 text-xs tracking-widest">INTERNATIONAL SCHOOL</p>
          <p className="mt-4 max-w-xs text-sm leading-7 text-slate-400">
            Inspiring Young Minds. Building Global Leaders. A place where every learner is encouraged to explore, grow
            and shine.
          </p>
          <div className="mt-5 flex gap-3">
            {[Facebook, Instagram, Youtube].map((I, i) => (
              <a key={i} href="#" aria-label="Social media" className="rounded-full bg-white/10 p-2">
                <I size={17} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-5 font-bold text-white">Explore</h3>
          {[
            ['About Us', '/about'],
            ['Academics', '/academics'],
            ['Admissions', '/admissions'],
            ['Campus', '/campus'],
            ['Student Life', '/student-life'],
          ].map(([n, p]) => (
            <Link key={p} to={p} className="mb-3 block text-sm hover:text-orange-300">
              {n}
            </Link>
          ))}
        </div>
        <div>
          <h3 className="mb-5 font-bold text-white">Student Resources</h3>
          {[
            ['News & Updates', '/news'],
            ['Gallery', '/gallery'],
            ['Parent Corner', '/parent-corner'],
            ['Student Corner', '/student-corner'],
            ['Careers', '/careers'],
          ].map(([n, p]) => (
            <Link key={p} to={p} className="mb-3 block text-sm hover:text-orange-300">
              {n}
            </Link>
          ))}
        </div>
        <div>
          <h3 className="mb-5 font-bold text-white">Get in Touch</h3>
          <p className="mb-4 flex gap-3 text-sm">
            <MapPin size={18} /> School address to be confirmed
          </p>
          <p className="mb-4 flex gap-3 text-sm">
            <Phone size={18} /> Phone number to be added
          </p>
          <p className="flex gap-3 text-sm">
            <Mail size={18} /> Email to be added
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Raynott International School. All rights reserved.
      </div>
    </footer>
  );
}