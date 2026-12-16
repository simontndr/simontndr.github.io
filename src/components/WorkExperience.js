import { Link } from "react-router-dom";

const WorkExperience = ({ experience }) => {
  const jobTitle = experience.jobTitle;
  const company = experience.company;
  const startDate = experience.startDate;
  const endDate = experience.endDate;
  const description = experience.description;
  const photoUrl = experience.photoUrl;
  const Quote = experience.Quote;
  const reportUrl = experience.reportUrl;

  return (
    <div className="work-experience mb-5 flex w-full flex-wrap-reverse items-center justify-center lg:mb-3">
      <div className="work-photo flex items-center justify-end md:w-[50%]">
        <div className="my-10 flex flex-col items-center justify-center px-8 md:w-[60%]">
          {photoUrl && (
            <img
              loading="lazy"
              decoding="async"
              src={photoUrl}
              alt={jobTitle}
              className="h-[250px] w-[250px] object-contain"
            />
          )}
          {Quote && (
            <blockquote className="mt-4 font-manrope text-sm italic text-midnight">
              "{Quote}"
            </blockquote>
          )}
        </div>
      </div>

      <div className="work-content flex w-full flex-col items-center px-10 md:w-[50%]">
        <p className="mb-2 w-full text-right font-manrope text-sm font-bold text-midnight md:w-[70%]">
          {startDate} - {endDate}
        </p>

        <div className="flex w-full flex-col items-start md:w-[70%]">
          <h3 className="mb-1 text-left font-syncopate text-lg font-bold uppercase text-midnight">
            {jobTitle}
          </h3>
          <p className="text-gray-500 mb-3 text-left font-syncopate text-sm uppercase text-royal md:text-base">
            {company}
          </p>
          <p className="mt-2 text-left font-manrope text-sm text-midnight md:text-base">
            {description}
          </p>

          {reportUrl && (
            <Link
              to={reportUrl}
              className="group mt-3 inline-flex items-center gap-2 self-start border-b pb-1 font-manrope text-sm font-bold text-midnight hover:border-b hover:text-royal"
            >
              Co-op Report
              <span className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
                &#8599;&#xFE0E;
              </span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default WorkExperience;
