// import { useState } from "react";
// import {
//   FiGithub,
//   FiLinkedin,
//   FiMail,
//   FiMapPin,
//   FiSend,
// } from "react-icons/fi";

// function Contact() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     subject: "",
//     message: "",
//   });
//   const [loading, setLoading] = useState(false);
//   const [status, setStatus] = useState("");

//   const handleChange = (event) => {
//     setFormData({ ...formData, [event.target.name]: event.target.value });
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     setLoading(true);
//     setStatus("");

//     try {
//       const response = await fetch("http://localhost:5000/api/contact", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(formData),
//       });
//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || "Failed to send message.");
//       }

//       setStatus(data.message || "Your message has been sent.");
//       setFormData({ name: "", email: "", subject: "", message: "" });
//     } catch (error) {
//       setStatus(error.message || "Something went wrong. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <section
//       id="contact"
//       className="border-t border-slate-800 bg-slate-900/40 py-24"
//     >
//       <div className="mx-auto max-w-6xl px-6">
//         <div className="mb-14 text-center">
//           <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-500">
//             Let's Connect
//           </p>
//           <h2 className="text-4xl font-extrabold text-white sm:text-5xl">
//             Contact Me
//           </h2>
//           <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-blue-600" />
//         </div>

//         <div className="grid gap-12 lg:grid-cols-2">
//           <div>
//             <h3 className="text-2xl font-bold text-white">
//               Let's work together
//             </h3>
//             <p className="mt-4 leading-7 text-slate-400">
//               Have a project idea, opportunity, or just want to connect? Send me
//               a message.
//             </p>

//             <div className="mt-8 flex items-center gap-4 text-slate-300">
//               <FiMail className="text-blue-400" />
//               <a
//                 href="mailto:prakashkumarchalaune10@gmail.com"
//                 className="transition hover:text-blue-400"
//               >
//                 prakashkumarchalaune10@gmail.com
//               </a>
//             </div>
//             <div className="mt-4 flex items-center gap-4 text-slate-300">
//               <FiMapPin className="text-blue-400" />
//               <span>Salyan, Nepal</span>
//             </div>

//             <div className="mt-8 flex gap-5">
//               <a
//                 href="https://github.com/prakash88-tech"
//                 target="_blank"
//                 rel="noreferrer"
//                 aria-label="GitHub"
//                 className="text-slate-400 transition hover:text-blue-400"
//               >
//                 <FiGithub size={22} />
//               </a>
//               <a
//                 href="https://www.linkedin.com/in/prakash-chalaune-9b129031b/"
//                 target="_blank"
//                 rel="noreferrer"
//                 aria-label="LinkedIn"
//                 className="text-slate-400 transition hover:text-blue-400"
//               >
//                 <FiLinkedin size={22} />
//               </a>
//             </div>
//           </div>

//           <form
//             onSubmit={handleSubmit}
//             className="space-y-5 rounded-xl border border-slate-800 bg-slate-950/80 p-6 sm:p-8"
//           >
//             <h3 className="text-xl font-bold text-white">Send Me a Message</h3>
//             <div>
//               <label
//                 htmlFor="contact-name"
//                 className="mb-2 block text-sm font-medium text-slate-300"
//               >
//                 Your Name
//               </label>
//               <input
//                 id="contact-name"
//                 name="name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 autoComplete="name"
//                 required
//                 className="w-full rounded-md border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
//               />
//             </div>
//             <div>
//               <label
//                 htmlFor="contact-email"
//                 className="mb-2 block text-sm font-medium text-slate-300"
//               >
//                 Your Email
//               </label>
//               <input
//                 id="contact-email"
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 autoComplete="email"
//                 required
//                 className="w-full rounded-md border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
//               />
//             </div>
//             <div>
//               <label
//                 htmlFor="contact-subject"
//                 className="mb-2 block text-sm font-medium text-slate-300"
//               >
//                 Subject
//               </label>
//               <input
//                 id="contact-subject"
//                 name="subject"
//                 value={formData.subject}
//                 onChange={handleChange}
//                 className="w-full rounded-md border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
//               />
//             </div>
//             <div>
//               <label
//                 htmlFor="contact-message"
//                 className="mb-2 block text-sm font-medium text-slate-300"
//               >
//                 Your Message
//               </label>
//               <textarea
//                 id="contact-message"
//                 name="message"
//                 value={formData.message}
//                 onChange={handleChange}
//                 rows="5"
//                 required
//                 className="w-full resize-y rounded-md border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
//               />
//             </div>
//             <button
//               type="submit"
//               disabled={loading}
//               className="flex w-full items-center justify-center gap-2 rounded-md bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500 disabled:cursor-wait disabled:opacity-60"
//             >
//               <FiSend />
//               {loading ? "Sending..." : "Send Message"}
//             </button>
//             {status && (
//               <p role="status" className="text-sm text-slate-300">
//                 {status}
//               </p>
//             )}
//           </form>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Contact;

import { useState } from "react";
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiSend,
} from "react-icons/fi";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [isError, setIsError] = useState(false);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setStatus("");
    setIsError(false);

    try {
      const response = await fetch(
        "http://localhost:5001/api/contacts",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const contentType = response.headers.get("content-type");

      if (!contentType || !contentType.includes("application/json")) {
        throw new Error(
          "Invalid server response. Please check your backend API route."
        );
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to send message.");
      }

      setStatus(data.message || "Your message has been sent successfully!");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

    } catch (error) {
      console.error("Contact Form Error:", error);
      setIsError(true);
      setStatus(
        error.message || "Something went wrong. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-slate-800 bg-slate-900/40 py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-500">
            Let's Connect
          </p>

          <h2 className="text-4xl font-extrabold text-white sm:text-5xl">
            Contact Me
          </h2>

          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-blue-600" />
        </div>

        <div className="grid gap-12 lg:grid-cols-2">

          {/* Contact Information */}

          <div>
            <h3 className="text-2xl font-bold text-white">
              Let's work together
            </h3>

            <p className="mt-4 leading-7 text-slate-400">
              Have a project idea, opportunity, or just want to connect?
              Send me a message.
            </p>

            <div className="mt-8 flex items-center gap-4 text-slate-300">
              <FiMail className="text-blue-400" />

              <a
                href="mailto:prakashkumarchalaune10@gmail.com"
                className="transition hover:text-blue-400"
              >
                prakashkumarchalaune10@gmail.com
              </a>
            </div>

            <div className="mt-4 flex items-center gap-4 text-slate-300">
              <FiMapPin className="text-blue-400" />
              <span>Salyan, Nepal</span>
            </div>

            <div className="mt-8 flex gap-5">
              <a
                href="https://github.com/prakash88-tech"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="text-slate-400 transition hover:text-blue-400"
              >
                <FiGithub size={22} />
              </a>

              <a
                href="https://www.linkedin.com/in/prakash-chalaune-9b129031b/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-slate-400 transition hover:text-blue-400"
              >
                <FiLinkedin size={22} />
              </a>
            </div>
          </div>

          {/* Contact Form */}

          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-xl border border-slate-800 bg-slate-950/80 p-6 sm:p-8"
          >
            <h3 className="text-xl font-bold text-white">
              Send Me a Message
            </h3>

            <div>
              <label
                htmlFor="contact-name"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Your Name
              </label>

              <input
                id="contact-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                required
                className="w-full rounded-md border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Your Email
              </label>

              <input
                id="contact-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
                className="w-full rounded-md border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Subject
              </label>

              <input
                id="contact-subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full rounded-md border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Your Message
              </label>

              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                required
                className="w-full resize-y rounded-md border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500 disabled:cursor-wait disabled:opacity-60"
            >
              <FiSend />

              {loading ? "Sending..." : "Send Message"}
            </button>

            {status && (
              <p
                role="status"
                className={`text-sm ${
                  isError ? "text-red-400" : "text-green-400"
                }`}
              >
                {status}
              </p>
            )}
          </form>

        </div>
      </div>
    </section>
  );
}

export default Contact;
