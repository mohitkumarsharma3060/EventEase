'use client';
import Navbar from '@/components/Navbar';

export default function About() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 px-6 py-12">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-purple-700 mb-6">About Us</h1>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            Welcome to{" "}
            <span className="font-semibold text-purple-600">Webtech</span> —
            your one-stop destination for discovering, organizing, and attending
            the most exciting tech and innovation events. Whether you&nbsb;re an
            aspiring developer, tech enthusiast, or startup founder, we connect
            you to experiences that inspire growth, collaboration, and
            innovation.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-semibold text-purple-600 mb-2">
                Our Mission
              </h3>
              <p className="text-gray-600 text-sm">
                Empower learners and creators by connecting them with
                world-class events and workshops that drive innovation.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-semibold text-purple-600 mb-2">
                Our Vision
              </h3>
              <p className="text-gray-600 text-sm">
                To build a thriving tech community that learns, collaborates,
                and grows together through curated events and inclusive
                platforms.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-semibold text-purple-600 mb-2">
                Our Team
              </h3>
              <p className="text-gray-600 text-sm">
                A passionate group of developers, designers, educators, and
                event planners committed to making event discovery simple,
                beautiful, and impactful.
              </p>
            </div>
          </div>

          <div className="mt-16 text-left space-y-12">
            <div>
              <h2 className="text-2xl font-semibold text-purple-700 mb-2">
                Why Choose Webtech?
              </h2>
              <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
                <li>
                  Curated and verified tech events, workshops, and summits
                </li>
                <li>Easy-to-use platform with mobile responsiveness</li>
                <li>Personalized recommendations based on your interests</li>
                <li>Seamless ticketing and event reminders</li>
                <li>Community-driven and constantly evolving</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-purple-700 mb-2">
                What We Offer
              </h2>
              <p className="text-gray-600 text-sm">
                We bring together thousands of tech lovers and thought leaders
                across the globe through:
              </p>
              <div className="grid md:grid-cols-2 gap-4 mt-4">
                <div className="bg-white p-4 rounded shadow-sm">
                  <h4 className="font-semibold text-purple-600">
                    Tech Conferences
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Global and regional conferences featuring top industry
                    speakers.
                  </p>
                </div>
                <div className="bg-white p-4 rounded shadow-sm">
                  <h4 className="font-semibold text-purple-600">
                    Innovation Hackathons
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Participate in exciting challenges to build, compete, and
                    win.
                  </p>
                </div>
                <div className="bg-white p-4 rounded shadow-sm">
                  <h4 className="font-semibold text-purple-600">
                    Entrepreneurship Bootcamps
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Learn how to pitch, build, and scale your startup ideas.
                  </p>
                </div>
                <div className="bg-white p-4 rounded shadow-sm">
                  <h4 className="font-semibold text-purple-600">
                    Hands-on Workshops
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Skill-based sessions on trending tech like AI, Web3, and
                    more.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-purple-700 mb-2">
                Join Our Community
              </h2>
              <p className="text-gray-600 text-sm">
                Whether you&nbsb;re a learner, mentor, speaker, or event
                organizer, Webtech is your home. Join our growing community and
                stay ahead in the world of technology.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
