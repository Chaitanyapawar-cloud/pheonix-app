export default function Footer() {
  return (
<footer
      id="contact"
      className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 text-white"
    >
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
           

             <p className="mt-2 leading-7 text-white">
               Talegaon Dabhade, Pune,<br />
               Maharashtra, India<br />
              
             </p>
           </div>
         </div>

         <div className="my-3 border-t border-white/20"></div>

         <div className="flex flex-col items-center justify-between gap-2 text-sm text-blue-200 md:flex-row">

           <p>
             © {new Date().getFullYear()} Phoenix Web Services. All rights reserved.
           </p>


         </div>

       </div>
     </footer>
   );
 }

