import Link from "next/link";

async function getHeaderData() {
  const res = await fetch(
    "http://localhost:1337/api/header?populate=*",
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch header data");
  }

  const json = await res.json();
  return json.data;
}

export default async function Header() {
  const header = await getHeaderData();

  const logoUrl = header.logo?.url
    ? `http://localhost:1337${header.logo.url}`
    : "";

  return (
    <header className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-24 flex items-center justify-between">

          
          <div className="flex items-center gap-4">
            {logoUrl && (
              <img
                src={logoUrl}
                alt={header.title}
                className="w-16 h-16 object-contain rounded-full border-2 border-amber-200"
              />
            )}

            <div>
              <h1 className="text-2xl font-bold tracking-[0.15em] text-amber-200">
                {header.title}
              </h1>

              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                {header.subtitle}
              </p>
            </div>
          </div>

          
          <div className="flex items-center gap-10">

            <nav>
              <ul className="flex items-center gap-8 px-20">
                {header.headData.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      className="
                        relative
                        text-sm
                        uppercase
                        tracking-wider
                        font-medium
                        text-slate-200
                        transition-all
                        duration-200
                        hover:text-amber-200

                        after:absolute
                        after:left-0
                        after:-bottom-2
                        after:h-[2px]
                        after:w-0
                        after:bg-amber-200
                        after:transition-all
                        after:duration-300

                        hover:after:w-full
                      "
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            
            <Link
              href={header.button[0].href}
              className="
                border-2
                border-amber-200
                text-amber-200
                px-6
                py-3
                rounded-full
                text-sm
                font-semibold
                uppercase
                tracking-widest
                transition-all
                duration-300
                hover:bg-amber-300
                hover:text-slate-950
              "
            >
              {header.button[0].label}
        
            </Link>

          </div>
        </div>
      </div>
    </header>
  );
}