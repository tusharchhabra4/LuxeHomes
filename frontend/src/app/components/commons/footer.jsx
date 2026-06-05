import Link from "next/link";

async function getFooterData() {
  const res = await fetch(
    "http://localhost:1337/api/footer?populate=*",
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch footer data");
  }

  const json = await res.json();
  return json.data;
}

export default async function Footer() {
  const footer = await getFooterData();

  return (
    <footer className="bg-slate-950 border-t border-slate-800 ">
      <div className="max-w-7xl mx-auto px-6 py-10 ">

        
        <div className="grid md:grid-cols-3 gap-12">

          
          <div>
            <h2 className="text-3xl font-bold text-amber-200 mb-4 tracking-[0.15em]">
              {footer.title}
            </h2>

            <p className="text-slate-400 leading-relaxed">
              {footer.description}
            </p>
          </div>

          
          <div>
            

            <ul className="space-y-3">
              {footer.footdata.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="
                      text-slate-400
                      hover:text-amber-200
                      transition-colors
                      duration-300
                    "
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          
          <div>
            

            <ul className="space-y-3">
              {footer.rights.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="
                      text-slate-400
                      hover:text-amber-200
                      transition-colors
                      duration-300
                    "
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        
        <div className="border-t border-slate-800 my-10"></div>

        
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-sm text-slate-500">
            {footer.copyright}
          </p>
        </div>

      </div>
    </footer>
  );
}