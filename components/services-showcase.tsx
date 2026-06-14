"use client";

import Image from "next/image";
import { useState } from "react";

type ServiceItem = {
  num: string;
  name: string;
  desc: string;
  price: string;
  image: {
    src: string;
    alt: string;
  };
};

type ServicesShowcaseProps = {
  items: ServiceItem[];
};

export const ServicesShowcase = ({
  items,
}: ServicesShowcaseProps): React.JSX.Element => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = items[activeIndex];

  return (
    <div className="services-suite">
      <div className="services-suite-layout">
        <div className="services-suite-stage" aria-live="polite">
          {items.map((item, index) => (
            <div
              key={item.num}
              className={`services-suite-image${
                index === activeIndex ? " active" : ""
              }`}
              aria-hidden={index !== activeIndex}
            >
              <Image
                src={item.image.src}
                alt={item.image.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 900px) 55vw, 50vw"
                priority={index === 0}
              />
            </div>
          ))}

          <div className="services-suite-overlay">
            <p className="services-suite-index">{activeItem.num}</p>
            <h3 className="services-suite-title">{activeItem.name}</h3>
            <p className="services-suite-desc">{activeItem.desc}</p>
            <div className="services-suite-actions">
              <span className="services-suite-price">From {activeItem.price}</span>
              <a href="#booking" className="services-suite-cta">
                Book Appointment
              </a>
            </div>
          </div>
        </div>

        <div className="services-suite-menu" role="navigation" aria-label="Services menu">
          {items.map((item, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                key={item.num}
                type="button"
                className={`services-suite-item${isActive ? " active" : ""}`}
                onClick={() => setActiveIndex(index)}
                aria-current={isActive ? "true" : undefined}
              >
                <span className="services-suite-item-num">{item.num}</span>
                <span className="services-suite-item-name">{item.name}</span>
                <span className="services-suite-item-price">{item.price}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
