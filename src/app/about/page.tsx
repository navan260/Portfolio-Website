import profile from "@/../data/profile.json";

export default function About() {
  return (
    <main className="flex flex-col items-center min-h-screen bg-black p-8 mt-15">
      <h1 className="text-4xl font-bold mb-4 text-blue-400">About Me</h1>
      <p className="text-lg text-gray-300 max-w-xl text-center mb-6">
        {profile.bio}
      </p>
      <AboutComponent title="Skills">
        <SkillList skills={profile.skills} />
      </AboutComponent>
      <AboutComponent title="Education">
        <EducationList education={profile.education} />
      </AboutComponent>
    </main>
  );
}

function AboutComponent({title, children}: {title: string, children: React.ReactNode}) {
    return (
        <div className="mb-6 w-full max-w-2xl">
            <h2 className="text-2xl font-semibold text-blue-300 mb-2">{title}</h2>
            {children}
        </div>
    );
}

function SkillList({skills}: {skills: string[]}) {
    return (
        <ul className="flex flex-wrap gap-3 justify-center">
            {skills.map(skill => (
                <SkillItem key={skill} skill={skill} />
            ))}
        </ul>
    );
}

function SkillItem({skill}: {skill: string}) {
    return (
        <li key={skill} className="bg-gray-800 text-blue-200 px-4 py-2 rounded shadow">
            {skill}
        </li>
    );
}

function EducationItem({degree, institution, year}: {degree: string, institution: string, year: string}) {
    return (
        <div className="bg-gray-800 p-4 rounded shadow mb-4 w-full">
            <h3 className="text-xl font-semibold text-blue-300">{degree}</h3>
            <p className="text-gray-300">{institution}</p>
            <p className="text-gray-400">{year}</p>
        </div>
    );
}

function EducationList({education}: {education: {degree: string, institution: string, year: string}[]}) {
    return (
        <div className="w-full flex flex-col items-center">
            {education.map(edu => (
                <EducationItem key={edu.degree} degree={edu.degree} institution={edu.institution} year={edu.year} />
            ))}
        </div>
    );
}