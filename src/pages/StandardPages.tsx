import PageBanner from '../components/PageBanner';
import SectionTitle from '../components/SectionTitle';
import ContactForm from '../components/ContactForm';
import {BookOpen,Target,Heart,Users,FlaskConical,Monitor,Dumbbell,Palette,Trophy} from 'lucide-react';

type Props={kind:'about'|'academics'|'admissions'|'campus'|'student'|'gallery'|'news'|'careers'|'contact'|'portal'};
const config:Record<Props['kind'],{title:string;sub:string;eyebrow:string;heading:string;desc:string;cards:string[]}>={
    about:{
        title:'About Us',
        sub:'Discover the values, vision and educational philosophy behind the Raynott learning journey.',
        eyebrow:'Who we are',
        heading:'Education that opens possibilities',
        desc:'Raynott International School aims to create a welcoming environment where learners develop knowledge, confidence, leadership and a love of lifelong learning.',
        cards:['Our Vision: Inspire knowledge, confidence, leadership and lifelong learning.','Our Mission: Make learning meaningful through academic growth, innovation and character development.',
            'Our Values: Respect, curiosity, integrity, compassion and responsibility.']
    },
    academics:{
        title:'Academics',
        sub:'A learning journey that grows with every stage of childhood and adolescence.',
        eyebrow:'Learning stages',
        heading:'Programmes for every stage',
        desc:'The school content lists five academic stages. Confirm the official curriculum, board and class details with the school.',
        cards:['Pre-Primary — Play, discovery and early learning.','Primary — Literacy, numeracy and essential learning habits.','Middle School — Subject exploration and independent thinking.','Secondary — Deeper subject knowledge and study skills.','Senior Secondary — Focused pathways and higher education preparation.','Assessment & Support — Feedback, guidance and enrichment.']
    },
    admissions:{
        title:'Admissions',sub:'Begin your child’s journey with us. Explore the admission steps and send an enquiry.',
        eyebrow:'How to apply',
        heading:'A simple admission journey',
        desc:'Confirm class-wise eligibility, admission dates, fee details and required documents with the school.',
        cards:['01 — Make an enquiry with the admissions office.','02 — Arrange a campus visit and explore the programmes.','03 — Complete the official application and provide documents.','04 — Follow up with the school for the next steps.']
    },
    campus:{
        title:'Campus & Facilities',
        sub:'Explore the spaces and resources that can make learning engaging and meaningful.',
        eyebrow:'Our environment',
        heading:'Spaces to learn, create and connect',
        desc:'Keep only facilities confirmed by the school and replace sample imagery with approved campus photographs.',
        cards:['Classrooms & learning spaces','Library & reading resources','Science laboratories','Computer & technology facilities','Sports & recreation','Activity and collaborative spaces']
    },
    student:{
        title:'Student Life',
        sub:'Learning extends beyond the classroom through experiences, friendships and discovery.',
        eyebrow:'Beyond lessons',
        heading:'Find your interests. Discover your strengths.',
        desc:'A vibrant student experience gives learners opportunities to participate, collaborate and develop confidence.',
        cards:['Sports & fitness','Arts & creativity','Clubs & interests','Community & leadership','Activities & events','Student achievements']
    },
    gallery:{
        title:'Gallery',
        sub:'A glimpse of learning, creativity and community life.',
        eyebrow:'Moments at Raynott',
        heading:'Explore our gallery',
        desc:'These are temporary images for layout demonstration. Replace them with approved school photographs.',
        cards:['Learning together','Creative classroom','Campus life','Science exploration','Reading & discovery','Sports & teamwork']
    },
    news:{
        title:'News & Updates',
        sub:'Stay connected with announcements, events and stories from the school community.',
        eyebrow:'What’s happening',
        heading:'Latest from our school',
        desc:'Replace these sample cards with actual school announcements and dated updates.',cards:['School announcements','Upcoming events','Student achievements']},
    careers:{
        title:'Careers',
        sub:'Be part of a community that supports learning, growth and possibility.',
        eyebrow:'Work with us',
        heading:'Help shape meaningful learning experiences',
        desc:'Add verified job titles, qualifications, responsibilities and application deadlines when supplied by the school.',
        cards:['Current vacancies — to be confirmed','Teaching opportunities — details to be added','Administrative opportunities — details to be added']
    },
    contact:{
        title:'Contact Us',
        sub:'We would be happy to hear from you. Reach out for enquiries and further information.',
        eyebrow:'Get in touch',
        heading:'Let’s start a conversation',
        desc:'Contact details below are placeholders. Replace them with verified school information.',
        cards:['School address to be confirmed','Official phone number to be added','Official email address to be added','Office hours to be confirmed']
    },
    portal:{
        title:'Parent & Student Corner',
        sub:'A central place for school-related resources and updates.',
        eyebrow:'Portal access',
        heading:'Secure portal information',
        desc:'A real parent or student portal requires an authorised login system and backend. This demonstration website does not provide account access.',
        cards:['Contact the school for official parent portal access.','Contact the school for official student portal access.']
    }
};
const iconList=[BookOpen,Target,Heart,Users,FlaskConical,Monitor,Dumbbell,Palette,Trophy];
export default function StandardPage({kind}:Props){
    const c=config[kind];const gallery=kind==='gallery';
    return <>
    <PageBanner title={c.title} subtitle={c.sub}/>
    <section className="section-space container-page">
        <SectionTitle eyebrow={c.eyebrow} title={c.heading} description={c.desc}/>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.cards.map((item,i)=>{
                const Icon=iconList[i%iconList.length];
                return <article key={item} className="card p-6">
                    <span className="mb-5 flex size-12 items-center justify-center rounded-xl bg-violet-100 text-orange-600">
                        <Icon size={24}/>
                    </span>
                    <h3 className="font-bold text-[#172554]">{item.split(' — ')[0]}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.includes(' — ')?item.split(' — ')[1]:'Add the approved school information and details for this section.'}</p>
                </article>
                })
            }
        </div>
        {gallery&&<p className="mt-6 text-xs text-slate-500">Note: Add a real photo gallery using approved school images before publishing.</p>}
    </section>
    {kind==='about'&&<section id="message" className="bg-violet-50 py-14">
        <div className="container-page">
            <h2 className="text-2xl font-bold text-[#172554]">Leadership Message</h2>
            <p className="mt-3 max-w-2xl leading-7 text-slate-600">Add the approved Chairman’s or Principal’s message and name here. Do not publish this sample as an actual quotation.</p>
        </div>
    </section>}
    {kind==='admissions'&&<section className="bg-violet-50 py-14">
        <div className="container-page">
            <h2 className="mb-6 text-2xl font-bold text-[#172554]">Admission Enquiry</h2>
            <div className="max-w-2xl">
                <ContactForm/>
            </div>
        </div>
    </section>}
    {(kind==='contact'||kind==='careers')&&<section className="bg-violet-50 py-14">
        <div className="container-page max-w-3xl">
            <h2 className="mb-6 text-2xl font-bold text-[#172554]">{kind==='careers'?'Career Enquiry':'Send an Enquiry'}</h2>
            <ContactForm/>
        </div>
    </section>}
    </>
}