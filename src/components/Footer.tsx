export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-600 text-white" id="contact">
      <div className="mx-auto max-w-6xl px-3 py-10 sm:px-6 lg:px-8">

        <div className="grid gap-10 md:grid-cols-3">


          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white">
              Contact Us
            </h3>

            <ul className="mt-2 space-y-3 text-white">
              <li>📞 +91 8605388270</li>
              <li>📧 bpheonix2@gmail.com</li>
            </ul>
          </div>

          {/* Address */}
          <div>
           

            <p className="mt-2 leading-7 text-white">
              <br />
              Talegaon Dabhade, Pune,<br /> Maharashtra, India
              
            </p>
          </div>
        </div>

        {/* Bottom */}
        {/* <div className="mt-5 border-t border-gray-200 pt-4 text-center text-sm text-gray-500">
          © 2026 . All rights reserved.
        </div> */}
      </div>
    </footer>
  );
}


