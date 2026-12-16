const leadership = [
  {
    role: "HR Manager",
    organization: "Asian Business Leaders",
    url: "https://www.asianbusinessleaders.ca/",
    years: "2026",
  },
  {
    role: "Project Coordinator",
    organization: "Enactus Guelph",
    url: "https://www.enactusguelph.com/",
    years: "2025 - 2026",
  },
  {
    role: "Peer Helper",
    organization: "Cultural Diversity Services",
    url: "https://www.uoguelph.ca/studentexperience/cultural-diversity",
    years: "2024 - 2026",
  },
  {
    role: "Co-President",
    organization: "Filipino Student Association",
    url: "https://www.instagram.com/uogfsa/",
    years: "2024 - 2025",
  },
  {
    role: "Representative",
    organization: "PCDR Advisory Committee",
    url: "https://www.uoguelph.ca/experiential-learning/pcdr",
    years: "2025 - 2026",
  },
];

const LeadershipList = () => {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 font-manrope text-midnight md:px-8 lg:px-12">
      {leadership.map((item, index) => (
        <div
          key={item.organization}
          className={`group flex flex-col gap-x-4 gap-y-2 py-5 md:flex-row md:items-center md:justify-between md:gap-10 md:py-7 ${
            index !== leadership.length - 1 ? "border-b border-midnight/15" : ""
          }`}
        >
          <div className="flex flex-col text-left">
            <span className="font-syncopate text-lg font-bold uppercase md:text-xl lg:text-2xl">
              {item.role}
            </span>
            <span className="font-manrope text-sm font-medium text-midnight">{item.years}</span>
          </div>

          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-base font-semibold hover:text-royal lg:text-lg"
          >
            {item.organization}
            <span className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
              &#8599;&#xFE0E;
            </span>
          </a>
        </div>
      ))}
    </div>
  );
};

export default LeadershipList;
