import React, { useState } from "react";

const CategoryIcons = {
  "Cloud Infrastructure & IaC": (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-6 h-6 text-[var(--sec)] opacity-70"
    >
      <path d="M9.5 6C9.5 4.067 11.067 2.5 13 2.5C14.5 2.5 15.768 3.468 16.243 4.823C17.8 5.173 19 6.583 19 8.25C19 10.183 17.433 11.75 15.5 11.75H9C6.929 11.75 5.25 10.071 5.25 8C5.25 6.14 6.632 4.603 8.432 4.27C8.632 5.123 9.003 5.91 9.5 6ZM6.5 20C4.567 20 3 18.433 3 16.5C3 14.795 4.21 13.387 5.82 13.08C6.12 11.305 7.655 10 9.5 10H15.5C18.538 10 21 12.462 21 15.5C21 18.538 18.538 21 15.5 21H6.5Z"></path>
    </svg>
  ),
  "DevOps & Automation": (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-6 h-6 text-[var(--sec)] opacity-70"
    >
      <path d="M12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2ZM12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4ZM13 12V16H11V12H8L12 8L16 12H13Z"></path>
    </svg>
  ),
  "Monitoring & Reliability": (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-6 h-6 text-[var(--sec)] opacity-70"
    >
      <path d="M2 13H8C8 16.3137 10.6863 19 14 19C17.3137 19 20 16.3137 20 13H22C22 17.4183 18.4183 21 14 21C9.58172 21 6 17.4183 6 13H2ZM14 5C17.3137 5 20 7.68629 20 11H22C22 6.58172 18.4183 3 14 3C9.58172 3 6 6.58172 6 11H8C8 7.68629 10.6863 5 14 5ZM14 11C15.1046 11 16 11.8954 16 13C16 14.1046 15.1046 15 14 15C12.8954 15 12 14.1046 12 13C12 11.8954 12.8954 11 14 11Z"></path>
    </svg>
  ),
};

const SkillsList = () => {
  const [openItem, setOpenItem] = useState<string | null>(null);

  const skills = {
    "Cloud Infrastructure & IaC": [
      "AWS architecture design & optimization",
      "Terraform & Terragrunt for infrastructure as code",
      "High availability & disaster recovery strategies",
      "Cost optimization & capacity planning",
    ],
    "DevOps & Automation": [
      "CI/CD pipelines (Azure DevOps, Jenkins, GitHub Actions)",
      "Container orchestration (EKS, Helm, Karpenter)",
      "Python & Bash automation scripts",
      "Configuration management with Ansible",
    ],
    "Monitoring & Reliability": [
      "CloudWatch, Prometheus, Grafana, Zabbix",
      "SLI/SLO definition & alerting",
      "On-call rotation & incident response",
      "Performance tuning & observability",
    ],
  };

  const toggleItem = (item: string) => {
    setOpenItem(openItem === item ? null : item);
  };

  return (
    <div className="text-left pt-3 md:pt-9">
      <h3 className="text-[var(--white)] text-3xl md:text-4xl font-semibold md:mb-6">
        What I do?
      </h3>
      <ul className="space-y-4 mt-4 text-lg">
        {Object.entries(skills).map(([category, items]) => (
          <li key={category} className="w-full">
            <div
              onClick={() => toggleItem(category)}
              className="md:w-[400px] w-full bg-[#1414149c] rounded-2xl text-left hover:bg-opacity-80 transition-all border border-[var(--white-icon-tr)] cursor-pointer overflow-hidden"
            >
              <div className="flex items-center gap-3 p-4">
                {CategoryIcons[category]}
                <div className="flex items-center gap-2 flex-grow justify-between">
                  <div className="min-w-0 max-w-[200px] md:max-w-none overflow-hidden">
                    <span className="block truncate text-[var(--white)] text-lg">
                      {category}
                    </span>
                  </div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className={`w-6 h-6 text-[var(--white)] transform transition-transform flex-shrink-0 ${openItem === category ? "rotate-180" : ""
                      }`}
                  >
                    <path d="M11.9999 13.1714L16.9497 8.22168L18.3639 9.63589L11.9999 15.9999L5.63599 9.63589L7.0502 8.22168L11.9999 13.1714Z"></path>
                  </svg>
                </div>
              </div>

              <div
                className={`transition-all duration-300 px-4 ${openItem === category
                  ? "max-h-[500px] pb-4 opacity-100"
                  : "max-h-0 opacity-0"
                  }`}
              >
                <ul className="space-y-2 text-[var(--white-icon)] text-sm">
                  {items.map((item, index) => (
                    <div key={index} className="flex items-center">
                      <span className="pl-1">•</span>
                      <li className="pl-3">{item}</li>
                    </div>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SkillsList;
