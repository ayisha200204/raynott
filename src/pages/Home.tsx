import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Users, Brain, HeartHandshake, Trophy } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import PageBanner from '../components/PageBanner';

const features = [
  ['Academic learning', 'Building strong foundations, curiosity and a lifelong love of learning.', BookOpen],
  ['Supportive community', 'Positive relationships among learners, educators and families.', Users],
  ['Creative thinking', 'Opportunities to ask questions, explore ideas and solve problems.', Brain],
  ['Values & character', 'Growing with confidence, empathy and responsibility.', HeartHandshake],
] as const;

const levels = [
  ['Pre-Primary', 'Play, discovery and early learning experiences.'],
  ['Primary', 'Building essential skills and confidence.'],
  ['Middle School', 'Exploring subjects and independent thinking.'],
  ['Secondary', 'Strengthening knowledge and study skills.'],
  ['Senior Secondary', 'Preparing for future academic pathways.'],
];

export default function Home() {
  return (
    <>
      <section className="overflow-hidden bg-[#172554]">
        <div className="container-page grid min-h-[570px] items-center gap-12 py-16 lg:grid-cols-2">
          <div>
            <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-orange-200">
              A place to learn, explore and grow
            </span>
            <h1 className="mt-7 text-4xl font-black leading-tight text-white sm:text-6xl">
              Inspiring Young Minds. <span className="text-orange-400">Building Global Leaders.</span>
            </h1>
            <p className="mt-6 max-w-xl leading-8 text-blue-100">
              Where knowledge meets innovation and every child gets an opportunity to shine.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/admissions" className="btn-primary">
                Apply for Admission <ArrowRight size={17} />
              </Link>
              <Link to="/about" className="rounded-full border border-white/30 px-6 py-3 font-bold text-white">
                Explore Our School
              </Link>
            </div>
          </div>
          <img
            className="h-[370px] w-full rounded-[2rem] object-cover shadow-2xl sm:h-[440px]"
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1100&q=85"
            alt="Students learning in a classroom"
          />
        </div>
      </section>

      <section className="section-space container-page grid items-center gap-10 lg:grid-cols-2">
        <img
          className="h-80 w-full rounded-3xl object-cover"
          src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=85"
          alt="Classroom learning"
        />
        <div>
          <SectionTitle
            eyebrow="Welcome to Raynott"
            title="A learning journey filled with possibilities"
            description="Education is about more than lessons and examinations. It is about helping young people discover their strengths, build relationships and prepare for a changing world."
          />
          <Link to="/about" className="btn-secondary">
            Discover our story <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="section-space bg-violet-50">
        <div className="container-page">
          <SectionTitle
            centered
            eyebrow="The Raynott experience"
            title="A strong foundation for every learner"
            description="A balanced approach brings together knowledge, creativity, character and community."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(([title, desc, Icon]) => (
              <article key={title} className="card p-6">
                <Icon size={27} className="mb-5 text-orange-500" />
                <h3 className="font-bold text-[#172554]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space container-page">
        <SectionTitle
          eyebrow="Learning pathways"
          title="Academic programmes"
          description="Explore learning stages designed to support students as they grow."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {levels.map(([name, desc], i) => (
            <article key={name} className="card overflow-hidden">
              <div className="bg-violet-50 px-6 py-4 text-3xl font-black text-violet-300">0{i + 1}</div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#172554]">{name}</h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">{desc}</p>
                <Link to="/academics" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-orange-600">
                  Explore programme <ArrowRight size={15} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-space bg-violet-50">
        <div className="container-page grid items-center gap-8 md:grid-cols-2">
          <div>
            <SectionTitle
              eyebrow="Beyond the classroom"
              title="Experiences that help students grow"
              description="Activities, teamwork, sports, creative expression and school events help students build confidence and discover new interests."
            />
            <Link to="/student-life" className="btn-secondary">
              Explore student life
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img
              className="h-48 w-full rounded-2xl object-cover"
              src="https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=600&q=80"
              alt="Students playing sports"
            />
            <img
              className="h-48 w-full rounded-2xl object-cover"
              src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80"
              alt="Science activity"
            />
            <div className="card col-span-2 p-5">
              <Trophy className="mb-3 text-orange-500" />
              <b className="text-[#172554]">Discover, participate and shine</b>
              <p className="mt-2 text-sm text-slate-600">Celebrate learning in and beyond the classroom.</p>
            </div>
          </div>
        </div>
      </section>

      <PageBanner
        title="Give your child a bright start"
        subtitle="Explore admissions and discover the Raynott learning journey."
      />
    </>
  );
}