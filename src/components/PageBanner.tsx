export default function PageBanner({title,subtitle}:{title:string;subtitle:string}){
    return <section className="bg-[#172554] py-16 text-white sm:py-20">
        <div className="container-page">
            <p className="mb-3 text-xs font-bold uppercase tracking-[.18em] text-orange-300">Raynott International School</p>
            <h1 className="text-4xl font-extrabold sm:text-5xl">{title}</h1>
            <p className="mt-4 max-w-2xl leading-7 text-blue-100">{subtitle}</p>
        </div>
    </section>}