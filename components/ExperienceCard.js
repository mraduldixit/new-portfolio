import React from "react";

const ExperienceCard = () => {
  const JobDescription = [
    {
      title: "Western Union",
      location: "Pune, Maharashtra",
      year: "August 2023 - Present",
      desc: "As a Frontend Engineer, I worked on scalable, high-performance web applications involving digital payment integrations, admin platforms, and mobile app releases. I contributed to features like Apple Pay integration, multi-region user verification flows, and real-time analytics dashboards serving 80k+ users. My work also included refactoring legacy code, improving test coverage by 30%, and ensuring smooth, on-time app rollouts across iOS and Android.",
      url: "https://www.westernunion.com/gb/en/home.html",
      role: "Software Engineer",
    },
    {
      title: "Western Union",
      location: "Pune, Maharashtra",
      year: "Jan 2023 - July 2023",
      desc: "As a Frontend Intern, I contributed to a live Admin Portal used by agents in the Middle East for user verification and transaction management. I built role-based access control, real-time dashboards, and dynamic filters, which streamlined workflows and improved admin efficiency by 15-20%.",
      url: "https://www.westernunion.com/gb/en/home.html",
      role: "Software Engineer Intern",
    },
  ];
  return (
    <div className="grid md:grid-cols-1     ">
      <div className="order-2 md:order-2">
        <div className="flex flex-col gap-y-4 ">
          {JobDescription.map((item, idx) => (
            <div
              key={idx}
              className="border border-gray-200 shadow-md hover:shadow-2xl transition px-8 py-10  rounded-md"
            >
              <a href={item.url} target="_blank">
                {" "}
                <div className="flex-initial text-[17px]  font-medium">
                  {item.title}
                </div>
              </a>

              <div className="text-sm text-LightGray font-normal italic mt-1 ">
                {item.role}
              </div>
              <div className="text-LightGray text-xs opacity-50 font-normal italic">
                <a href={`${item.url}`} target="_blank" rel="noreferrer">
                  {item.url}
                </a>
              </div>
              <div className="text-LightGray text-sm font-normal mt-4 text-justify">
                {item.desc}
              </div>
              <div className="flex justify-between text-LightGray bg-DeepNightBlack w-full h-auto text-xs rounded-full py-3 px-6 mt-4 font-normal opacity-50">
                <div>{item.year}</div> <div>{item.location}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExperienceCard;
