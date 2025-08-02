"use client";
export default function Contact() {
  return (
    <>
      <div className="min-h-screen bg-white px-6 py-12">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-purple-700 mb-6">
            Contact Us
          </h1>
          <p className="text-gray-600 mb-10">
            Have questions or want to get in touch? We&nbsp;d love to hear from
            you!
          </p>

          <form className="bg-gray-100 p-6 rounded-lg shadow-md text-left space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Message
              </label>
              <textarea
                rows={4}
                placeholder="Your message..."
                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-purple-400"
              ></textarea>
            </div>
            <button
              type="submit"
              className="bg-purple-700 text-white px-6 py-2 rounded hover:bg-purple-800 transition-all"
            >
              Send Message
            </button>
          </form>

          {/* Contact Info Section */}
          <div className="mt-10 text-left bg-white border-t pt-6">
            <h2 className="text-2xl font-semibold text-purple-700 mb-4">
              Our Contact Information
            </h2>
            <ul className="space-y-3 text-gray-700">
              <li>
                <strong>Email:</strong> support@awesomeevents.com
              </li>
              <li>
                <strong>Phone:</strong> +91 98765 43210
              </li>
              <li>
                <strong>Address:</strong> 3rd Floor, Tech Park Building,
                Dehradun, India – 248001
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
