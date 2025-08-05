import { Accordion } from "./AccordionItem";
import React, { useState } from "react";

export function AccordionFunction() {
  const [activeIndex, setActiveIndex] = useState(0); // 0 = first open

  const handleToggle = (index) => {
    setActiveIndex(prevIndex => prevIndex === index ? -1 : index); // toggle open/close
  };

  const items = [
    {
      number: "01",
      title: "Consultation",
      content: "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements."
    },
    {
      number: "02",
      title: "Research and Strategy Development",
      content: "We conduct in-depth research on your industry and competitors and develop a tailored marketing strategy to help achieve your business goals."
    },
    {
      number: "03",
      title: "Implementation",
      content: "We execute the planned marketing strategies across the selected platforms, ensuring proper targeting and consistency."
    },
    {
      number: "04",
      title: "Monitoring and Optimization",
      content: "We continuously monitor campaign performance and adjust strategies for optimal results, improving ROI over time."
    },
    {
      number: "05",
      title: "Reporting and Communication",
      content: "You receive regular performance reports with clear metrics and analysis. We keep open communication to refine strategies together."
    },
    {
      number: "06",
      title: "Continual Improvement",
      content: "We evaluate long-term performance and identify new opportunities, ensuring your marketing stays effective and up to date."
    },
  ];

  return (
    <div className="accordion p-3" id="accordionPanelsStayOpenExample">
      {items.map((item, index) => (
        <Accordion
          key={index}
          number={item.number}
          title={item.title}
          content={item.content}
          isOpen={activeIndex === index}
          onToggle={() => handleToggle(index)}
        />
      ))}
    </div>
  );
}
