export default function About() {
  const features = [
    {
      icon: "💰",
      title: "Affordable Pricing",
      description: "Professional websites at budget-friendly prices."
    },
    {
      icon: "🌐",
      title: "Free Lifetime Hosting",
      description: "No recurring hosting charges for standard websites."
    },
    {
      icon: "🎁",
      title: "Free Standard Domain",
      description: "Get a free standard domain for your business."
    },
    {
      icon: "👨‍💻",
      title: "Experienced Developers",
      description: "Modern, responsive and user-friendly websites."
    }
  ];

  return (
    <section className="bg-gradient-to-b from-slate-50 via-white to-blue-50 py-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
            ABOUT US
          </p>

          <h2 className="text-4xl font-bold text-slate-900 md:text-5xl">
            Professional Website Development
            <span className="block text-blue-600">
              For Every Business
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            We build modern, responsive and high-performing websites
            that help businesses establish a strong online presence
            and convert visitors into customers.
          </p>

        </div>

        {/* Main Content */}

        <div className="mt-20 grid items-center gap-16 lg:grid-cols-2">

          {/* Left */}

          <div>

            <img
              src="images/about_img.png"
              alt="Website Design"
              className="mx-auto w-full max-w-lg"
            />

          </div>

          {/* Right */}

          <div>

            <h3 className="text-3xl font-bold text-slate-900">
              Your Trusted Website Development Partner
            </h3>

            <p className="mt-6 leading-8 text-slate-600">
              Phoenix Web Services is a result-driven website design company
              specializing in creating fast, attractive and user-friendly
              websites for businesses of all sizes.
            </p>

            <p className="mt-5 leading-8 text-slate-600">
              We work closely with every client to understand their business
              goals and build websites that strengthen their online presence,
              improve credibility and generate more customer enquiries.
            </p>

       

          </div>

        </div>

        {/* Why Choose Us */}

        <div className="mt-24">

          <div className="text-center">

            <h2 className="text-4xl font-bold text-slate-900">
              Why Choose Phoenix Web Services?
            </h2>

            <p className="mt-4 text-slate-600">
              Everything your business needs to establish a powerful online presence.
            </p>

          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

            {features.map((item, index) => (

              <div
                key={index}
                className="rounded-3xl bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >

                <div className="mb-5 text-5xl">
                  {item.icon}
                </div>

                <h3 className="text-xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {item.description}
                </p>

              </div>

            ))}

          </div>

        </div>

      </div>
    </section>
  );
}