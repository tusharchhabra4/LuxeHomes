import Link from "next/link";
import BackToTop from "./commons/backtotop.jsx";

async function getHomepageData() {
  const res = await fetch(
    "http://localhost:1337/api/homepages?populate[heading][populate]=*&populate[homebutton]=*&populate[prop]=*&populate[options][populate]=*",
    {
      cache: "no-store",
    },
  );

  if (!res.ok) {
    throw new Error("Failed to fetch homepage data");
  }

  const data = await res.json();
  return data.data[0];
}

export default async function HomePage() {
  const homepage = await getHomepageData();

  const hero = homepage.heading?.[0];
  const feature = homepage.prop?.[0];

  if (!hero || !feature) {
    return (
      <div className="min-h-screen bg-[#000117] flex items-center justify-center text-white">
        Error: Missing required data
      </div>
    );
  }

  return (
    <main className="bg-[#000222] min-h-screen text-white">
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-[#F5F1DD]">
              {hero.metaTitle}
            </h1>

            <p className="mt-6 text-lg text-slate-300 max-w-xl">
              {hero.metaDescription}
            </p>

            <div className="flex gap-5 mt-10">
              {homepage.homebutton?.map((btn, index) => (
                <Link
                  key={btn.id}
                  href={btn.href}
                  className={
                    index === 0
                      ? "bg-[#D9BC4A] text-black px-8 py-4 rounded-full font-semibold shadow-lg hover:scale-105 duration-300"
                      : "border border-[#D9BC4A] text-[#D9BC4A] px-8 py-4 rounded-full font-semibold hover:bg-[#D9BC4A] hover:text-black duration-300"
                  }
                >
                  {btn.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <img
              src={`http://localhost:1337${hero.shareImage?.[0]?.url}`}
              alt={hero.metaTitle}
              className="rounded-[28px] h-[350px] w-full object-cover shadow-[0_0_30px_rgba(251,191,36,0.45)]"
            />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-24">
        <div className="text-center mb-14">
          <h2 className="text-5xl font-bold text-[#F5F1DD]">{feature.title}</h2>

          <p className="mt-3 text-slate-400 text-lg">{feature.body}</p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-20">
          {homepage.options?.map((property) => (
            <div
              key={property.id}
              className="bg-[#081A3B] border border-[#18305C] rounded-3xl overflow-hidden hover:-translate-y-2 transition-all duration-300"
            >
              <img
                src={`http://localhost:1337${property.image?.url}`}
                alt={property.title}
                className="w-full h-64 object-cover"
              />

              <div className="p-5">
                <h4 className="text-white text-3xl font-semibold">
                  {property.title}
                </h4>

                <div className="mt-5">
                  <span className="inline-block bg-[#10264D] px-4 py-2 rounded-lg text-sm text-slate-300">
                    {property.description}
                  </span>
                </div>

                <p className="text-slate-400 mt-4">{property.location}</p>

                {/* Price + Button Row */}
                <div className="flex items-center justify-between mt-3">
                  <h3 className="text-[#D9BC4A] text-2xl font-bold">
                    {property.price}
                  </h3>

                  <Link
                    href={property.info?.[0]?.href}
                    className="bg-[#D9BC4A] text-black px-5 py-2.5 rounded-full font-semibold shadow-md hover:scale-105 transition-transform duration-300"
                  >
                    {property.info?.[0]?.label}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        <BackToTop />
      </section>
    </main>
  );
}
