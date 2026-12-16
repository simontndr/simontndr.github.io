import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import MarqueeTag from "../components/MarqueeTag";
import WorkExperience from "../components/WorkExperience";
import LeadershipList from "../components/LeadershipList";
import FooterBanner from "../components/FooterBanner";
import Footer from "../components/Footer";
import journeyBg from "../assets/hero-images/journeyHero.webp";
import journeySvg from "../assets/svgs/journey.svg";

import Duck from "../assets/experience-trinkets/duck.webp";
import House from "../assets/experience-trinkets/house.webp";
import Sheep from "../assets/experience-trinkets/sheep.webp";
import PhotoCard from "../assets/experience-trinkets/photoCard.webp";
import Brick from "../assets/experience-trinkets/brick.webp";
import Hirono from "../assets/experience-trinkets/hirono.webp";

const JourneyPage = () => {
  const softwareEngineeringIntern = {
    jobTitle: "Process Risk COE Intern",
    company: "RBC",
    startDate: "Jan 2027",
    endDate: "Present",
    description:
      "Supporting process risk management, strengthening internal controls, and improving operational resilience.",
    photoUrl: Brick,
    Quote: "Building the first line of defence, brick by brick!",
    reportUrl: "",
  };

  const leaseAnalyst = {
    jobTitle: "Lease Data Analyst",
    company: "BGIS",
    startDate: "May 2026",
    endDate: "Aug 2026",
    description:
      "Supported lease administration for National Bank's corporate real estate portfolio, focusing on data validation, reporting, and workflow improvements. Developed a tax bill tracking system that significantly improved team payment processing time.",
    photoUrl: Hirono,
    Quote:
      "Working with data requires a sharp attention to detail. It's almost like you need a magnifying glass!",
    reportUrl: "/leaseAnalyst#leaseAnalystTop",
  };

  const researchAssistant = {
    jobTitle: "User Experience Research Assistant",
    company: "University of Guelph",
    startDate: "May 2025",
    endDate: "Apr 2026",
    description:
      "Developed an AI-powered livestreaming platform used to facilitate research on improving accessibility and communication for digital communities. Conducted focus groups and supported requirements gathering to translate user feedback into product improvements.",
    photoUrl: PhotoCard,
    Quote:
      "Being a research assistant was like trading K-pop photo cards — you're constantly exchanging ideas, hoping to find the rare ones worth holding onto.",
    reportUrl: "/researchAssistant#researchTop",
  };

  const webAppDev = {
    jobTitle: "Web Application Developer",
    company: "Kenna",
    startDate: "Sep 2025",
    endDate: "Dec 2025",
    description:
      "Developed ERP features for BASF Agricultural Solutions, translating evolving business requirements into functional tools for supply chain partners. Collaborated with account managers and QA teams to ensure adherence with organizational standards.",
    photoUrl: Duck,
    Quote:
      "When developing software, sometimes explaining the problem out loud is all it takes to find the solution.",
    reportUrl: "/webDeveloper#webDevTop",
  };

  const teachingAssistant = {
    jobTitle: "Teaching Assistant (Software Design II)",
    company: "University of Guelph",
    startDate: "Jan 2025",
    endDate: "Apr 2025",
    description:
      "Oversaw students’ agile python data analysis projects. Guided sprint planning, deliverable tracking, and standups. Provided constructive feedback in office hours and troubleshooted technical challenges in coding labs.",
    photoUrl: Sheep,
    Quote:
      "As a teaching assistant, I wanted to be like a stuffed animal — there for unyielding support and reliability.",
    reportUrl: "",
  };

  const residenceAssistant = {
    jobTitle: "Residence Assistant",
    company: "University of Guelph",
    startDate: "Aug 2024",
    endDate: "Dec 2026",
    description:
      "Supported student housing communities through proactive risk management and relationship building. Conducted building inspections, identified emerging behaviour trends, and planned programming to foster an inclusive environment.",
    photoUrl: House,
    Quote:
      "Building a community is a lot like decorating a dollhouse — you always make sure there’s space for everyone.",
    reportUrl: "",
  };

  const workExperiences = [
    softwareEngineeringIntern,
    leaseAnalyst,
    researchAssistant,
    webAppDev,
    teachingAssistant,
    residenceAssistant,
  ];

  return (
    <div className="min-w-screen flex min-h-screen flex-col items-center justify-center">
      <Hero id="journeyTop" readMore="#overview" bgUrl={journeyBg} imageUrl={journeySvg} />

      <Navbar />

      <div id="overview" className="flex w-full flex-col items-center justify-center pt-20">
        <div className="px-8 md:w-[60%]">
          <h1 className="mb-10 font-syncopate text-2xl font-bold uppercase text-midnight md:text-3xl">
            Overview
          </h1>
          <div className="mb-[140px] text-left font-manrope text-midnight">
            <p className="mb-6">
              Over the past few years, I’ve worked with various teams: each belonging to a different
              industry, with its own goals and unique challenges. From real estate operations to
              financial services, the projects I’ve contributed to have been large in scope.
              However, to me, one common thread has emerged: effective decision-making is the
              difference between achieving your deliverables, or not.
            </p>
            <p className="mb-6">
              This epiphany has been the driving force behind my career direction. Using my
              background in software engineering, business, and statistics, I've found success in
              using data to improve existing processes and empower decision-makers.
            </p>
            <p>
              Although my journey is just getting started, I'm already grateful for the mentors and
              colleagues who have guided me along thus far. I'm always looking for new challenges,
              ways to develop my skillset, and opportunities to make an impact.
            </p>
          </div>
        </div>
        <MarqueeTag />
      </div>

      <div className="work-experience w-full bg-jicama py-20">
        <h3 className="mb-10 font-syncopate text-2xl uppercase text-midnight md:text-3xl">
          Roles ✦
        </h3>

        {workExperiences.map((experience, index) => (
          <WorkExperience
            key={index}
            experience={experience}
            jobTitle={experience.jobTitle}
            company={experience.company}
            startDate={experience.startDate}
            endDate={experience.endDate}
            description={experience.description}
            photoUrl={experience.photoUrl}
            Quote={experience.Quote}
            reportUrl={experience.reportUrl}
          />
        ))}
      </div>

      <div className="leadership flex w-full flex-col items-center justify-center">
        <MarqueeTag />

        <div className="py-[125px]">
          <h3 className="mb-10 font-syncopate text-2xl uppercase text-midnight md:text-3xl">
            Leadership ✦
          </h3>
          <LeadershipList />
        </div>

        <FooterBanner />
      </div>

      <Footer topRef={"#journeyTop"} />
    </div>
  );
};

export default JourneyPage;
