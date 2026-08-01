export default function Portfolio() {
  const projects = [
    {
      title: "SSS Laundry Services",
      image: "/images/sss_web.png",
      description:
        "Professional laundry & dry-cleaning website with responsive design, service pages and WhatsApp booking.",
      url: "https://sss-laundry-services.netlify.app/",
    },
    {
      title: "Used Books Market",
      image: "/images/usb_web.png",
      description:
        "Online marketplace where buyers and sellers can list and purchase used books with search and pagination.",
      url: "https://used-books-market.netlify.app/",
    },
    {
      title: "Many more in pipeline...",
      image: "/images/comming_soon.png",
      description:
        "Work in progress!",
      url: "#",
    }
  ];

  return (
    <section className="bg-gradient-to-b from-slate-50 to-white py-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
            OUR PORTFOLIO
          </p>

          <h2 className="mt-4 text-4xl font-bold text-slate-900 md:text-5xl">
            Websites We've Built
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Every business deserves a modern, fast and responsive website.
            Here are some of the projects we've recently completed.
          </p>
        </div>

        {/* About */}

        <div className="mt-16 rounded-3xl bg-white p-10 shadow-lg">
          <div className="grid gap-10 md:grid-cols-2">

            <div>
              <h3 className="text-3xl font-bold text-slate-900">
                Helping Businesses Grow Online
              </h3>

              <p className="mt-6 leading-8 text-slate-600">
                Phoenix Web Services designs modern, responsive and user-friendly
                websites that help businesses establish a strong online presence.
                We combine attractive UI, fast and mobile-first
                development to deliver websites that convert visitors into
                customers.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">

                <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
                  Responsive Design
                </span>

          

                <span className="rounded-full bg-purple-100 px-4 py-2 text-sm font-medium text-purple-700">
                  Fast Loading
                </span>

              </div>
            </div>

            <div className="flex items-center justify-center">
              <img
                src="/images/portfolio.png"
                alt="Website Design"
                className="max-h-80 rounded-2xl"
              />
            </div>

          </div>
        </div>

        {/* Projects */}

        <div className="mt-20 grid gap-8 md:grid-cols-3">

          {projects.map((project, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-3xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <img
                src={project.image}
                alt={project.title}
                className="h-56 w-full object-cover"
              />

              <div className="p-6">

                <h3 className="text-2xl font-bold text-slate-900">
                  {project.title}
                </h3>

                <p className="mt-4 text-slate-600">
                  {project.description}
                </p>

                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
                >
                  Visit Website →
                </a>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}