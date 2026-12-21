import React from "react";
import about1 from "../../assets/images/about/about1.jpg";
import about2 from "../../assets/images/about/about2.jpg";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger.js";

import { Button } from "../../components/ui/button";
import { useRef } from "react";
const AboutUsSection = () => {
  const container = useRef(null);
  gsap.registerPlugin(useGSAP, ScrollTrigger);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
          duration: 1.5,
        },
        scrollTrigger: {
          trigger: container.current,
          start: "top 20%",
          toggleActions: "play none none ",
        },
      });
      tl.from(".text1", {
        opacity: 0,
        x: 100,
      })
        .from(
          ".image1",
          {
            opacity: 0,
            x: -100,
          },
          "<",
        )
        .from(
          ".text2",
          {
            opacity: 0,
            x: -100,
          },
          "+=0.5",
        )
        .from(
          ".image2",
          {
            opacity: 0,
            x: 100,
          },
          "<",
        );
    },
    { scope: container.current },
  );
  return (
    <div ref={container}>
      <div className="flex overflow-hidden flex-col lg:flex-row items-center justify-center gap-10 lg:gap-10 px-10 py-20">
        <div className="image1 w-full lg:w-1/2">
          <img src={about1} alt="About Us" />
        </div>
        <div className="text1 w-full lg:w-1/2 flex flex-col gap-5">
          <h2 className="text-gray-500 uppercase">About us</h2>
          <h1 className="text-5xl font-bold">
            More Than Books. A World of Possibilities
          </h1>
          <p className="text-gray-700 mt-10">
            Welcome to BookChimp, your destination for discovering new stories,
            exploring different perspectives, and finding inspiration through
            reading.{" "}
          </p>
          <p className="text-gray-700">
            We believe every book opens a door to a new world, and we're here to
            help you find yours.
          </p>
          <Button className="w-40 mt-10 text-white px-6 py-5 bg-blue-800 hover:bg-blue-900">
            Explore Our Books
          </Button>
        </div>
      </div>
      <div className="overflow-hidden flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-10 px-10 py-20">
        <div className="text2 w-full lg:w-1/2 flex flex-col gap-5">
          <h1 className="text-4xl font-semibold">
            Discover the Story Behind BookChimp
          </h1>
          <p className="text-gray-700 mt-10">
            BookChimp is an online book discovery platform designed for readers
            who are passionate about stories, knowledge, and imagination. Our
            goal is to bring readers closer to the books they love by providing
            a simple and enjoyable way to explore different genres, discover new
            authors, and find their next favorite read.{" "}
          </p>
          <p className="text-gray-700 mt-10">
            {" "}
            Whether you're a passionate reader or just beginning your reading
            journey, BookChimp is here to make every discovery special.{" "}
          </p>
        </div>
        <div className="image2 w-full lg:w-1/2">
          <img src={about2} alt="About Us" />
        </div>
      </div>
    </div>
  );
};

export default AboutUsSection;
