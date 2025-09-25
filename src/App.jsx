import React from 'react';
import andreImage from '/src/assets/image/andre.jpeg';

// Reusable Job Entry Component that avoids using .map()
const JobEntry = ({ date, title, organization, details }) => (
  <div className="flex">
    <div className="w-1/4">
      <p className="text-sm font-light text-gray-600">{date}</p>
    </div>
    <div className="w-3/4">
      <strong className="block text-base text-gray-800">{title}</strong>
      <span className="block text-sm font-light italic text-gray-700">{organization}</span>
      <ul className="mt-0 list-disc list-inside space-y-0 text-base font-light text-gray-700">
        <li className="list-none flex items-start">
          <span className="mr-2">&bull;</span>
          <span>{details[0]}</span>
        </li>
        {details[1] && (
          <li className="list-none flex items-start">
            <span className="mr-2">&bull;</span>
            <span>{details[1]}</span>
          </li>
        )}
        {details[2] && (
          <li className="list-none flex items-start">
            <span className="mr-2">&bull;</span>
            <span>{details[2]}</span>
          </li>
        )}
        {details[3] && (
          <li className="list-none flex items-start">
            <span className="mr-2">&bull;</span>
            <span>{details[3]}</span>
          </li>
        )}
      </ul>
    </div>
  </div>
);

// Modular Header Component
const Header = () => (
  <div className="w-[3in] bg-[#094d73] text-white px-0 py-1 flex flex-col items-start">
    {/* Photo */}
    <div className="w-45 h-45 p-6 self-center">
      <img src={andreImage} alt="Andre" />
    </div>

    {/* Name & Title */}
    <div className="text-left w-full px-6 mb-4">
      <h1 className="text-4xl font-bold leading-tight">Andre<br />Dizon</h1>
    </div>

    {/* Contact Section */}
    <div className="w-full mb-6">
      <div className="bg-[#073e5c] w-full px-5 py-2">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
          Contact
        </h2>
      </div>
      <ul className="text-base font-light leading-relaxed mt-3 px-6">
        <li className="mb-2">
          <strong className="block text-white font-semibold">Address</strong>
          Mexico, Pampanga, Philippines
        </li>
        <li className="mb-2">
          <strong className="block text-white font-semibold">Phone</strong>
          +639451542674
        </li>
        <li>
          <strong className="block text-white font-semibold">E-mail</strong>
          cardizon.student@ua.edu.ph
        </li>
      </ul>
    </div>

    {/* Skills Section */}
    <div className="w-full">
      <div className="bg-[#073e5c] w-full px-5 py-2">
        <h2 className="text-base font-semibold uppercase tracking-wider text-white">
          Skills
        </h2>
      </div>
      <ul className="text-base font-light mt-3 px-12 space-y-2 list-disc">
        <li>Contributes effectively to group projects and team goals</li>
        <li>Analyzes technical problems logically before acting</li>
        <li>Finds innovative ways to solve development challenges</li>
        <li>Enthusiastic about exploring new technologies and frameworks</li>
        <li>Balances tasks and deadlines efficiently</li>
      </ul>
    </div>
  </div>
);

// Modular Experience Component
const Experience = () => (
  <div className="mb-4 pt-2 border-t-2 border-gray-300">
    <h2 className="text-lg font-semibold uppercase tracking-wider mb-2 text-gray-800 border-b-2 border-gray-300 pb-2">
      Experience
    </h2>
    <div className="space-y-6 mt-3">
      <JobEntry
        date="2024 - 2025"
        title="Student Project"
        organization="University of the Assumption"
        details={[
          "One of the developers of a static website for the Psychology Society of the University of the Assumption.",
          "One of the presenters for the website ua-psychsoc.site for Techkada 2024."
        ]}
      />
      <JobEntry
        date="2021 - 2025"
        title="Training and Seminars Attended"
        organization="University Of The Assumption"
        details={[
          "Lorenz Yyan Apostol & Mr. Gerald Saldi: Cybersecurity and Artificial Intelligence Forum (2025).",
          "UA BSIT Research Forum (2025).",
          "IPhiTech: Innovate and infulence: Your Personal Brand's Role In IT Excellence (2023).",
          "ENTREP Virtual Caravan Micropreneurs (2021)."
        ]}
      />
      <JobEntry
        date="2025"
        title="Certification"
        organization="University Of The Assumption"
        details={[
          "Information Technology Specialist on Databases"
        ]}
      />
    </div>
  </div>
);

// Modular Education Component
const Education = () => (
    <div className="mb-4 pt-2 border-t-2 border-gray-300">
      <h2 className="text-lg font-semibold uppercase tracking-wider mb-2 text-gray-800 border-b-2 border-gray-300 pb-2">
        Education
      </h2>
      <div className="text-sm text-gray-700 flex">
        <div className="w-1/4"></div>
        <div className="w-3/4">
          <div className="pl-0">
            <p>
              <strong className="block text-base">Senior High School</strong>
              <span className="italic block">University of the Assumption, San Fernando, Pampanga</span>
            </p>
            <p className="mt-2">
              <strong className="block text-base">Bachelor of Science: Information Technology</strong>
              <span className="italic block">University of the Assumption, San Fernando, Pampanga</span>
              <span className="text-sm text-gray-600 font-semibold block">Expected Graduation: May 2028</span>
            </p>
          </div>
        </div>
      </div>
    </div>
);

// Main App Component
const App = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-200">
      <div className="w-[8in] h-[11.2in] bg-white shadow-2xl flex font-sans">
        {/* Left Sidebar */}
        <Header />

        {/* Right Content */}
        <div className="w-[5in] p-8">
          {/* Summary */}
          <p className="text-base font-light leading-relaxed pb-4 text-gray-800">
            Motivated IT undergraduate eager to contribute technical skills and creativity to innovative projects. Seeking internships and entry-level roles to grow in web development and software engineering.
          </p>
          <Education />
          <Experience />
        </div>
      </div>
    </div>
  );
};

export default App;