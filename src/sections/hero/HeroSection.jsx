import React, { useRef } from "react";
import { Button } from "../../components/ui/button";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { heroSectionData } from "../../assets/data/data";
import { Link, useLocation } from "react-router-dom";
import { ChevronRight } from "lucide-react";

gsap.registerPlugin(useGSAP);

const HeroSection = () => {
  const location = useLocation();
  const container = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
          duration: 1.5,
        },
      });

      tl.from(".title", {
        y: 100,
        delay: 0.2,
        opacity: 0,
        stagger: 0.2,
      });
    },
    { scope: container },
  );

  return (
    <>
      {heroSectionData
        .filter((item) => item.page === location.pathname && item.page!== "/open")
        .map((item) => (
          <div ref={container} key={item.id}>
            <div
              className="top-hero top-0 absolute left-0 w-full h-screen  -z-10
        bg-no-repeat bg-cover bg-center 
        after:content-[''] after:absolute after:inset-0 after:-z-10
        after:bg-[linear-gradient(90deg,rgba(172,228,250,0.51)_0%,rgba(237,221,83,0.44)_37%,rgba(111,153,217,0.7)_100%)]"
              style={{ backgroundImage: `url(${item.image})` }}
            >
              <div className=" mt-20 flex flex-col lg:mt-14 md:mt-16 items-center">
                <h1 className="title w-5/6 md:w-3/4 font-semibold text-center text-gray-900 text-4xl lg:text-8xl/30 md:text-7xl/20  mt-24">
                  {item.title}
                </h1>
                <p className="title  mt-20 lg:mt-14 md:mt-16 sm:w-sm px-10 md:w-2xl text-center">
                  {item.desc}
                </p>
                {location.pathname === "/" && (
                  <Button className="mt-10 z-20  text-white px-6 py-5 bg-blue-800 border border-blue-800 transition-all cursor-pointer hover:bg-blue-900">
                    Discover More
                  </Button>
                )}
                {location.pathname !== "/" && (
                  <p className="flex gap-2 text-center mt-10">
                    {" "}
                    <Link to="/">Home</Link>{" "}
                    <ChevronRight size={24} strokeWidth={1.75} />{" "}
                    {location.pathname.slice(1)}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
    </>
  );
};

export default HeroSection;
