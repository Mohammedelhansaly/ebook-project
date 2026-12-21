import React from "react";
import {
  RiFacebookLine,
  RiInstagramLine,
  RiLinkedinLine,
  RiTwitterXLine,
} from "@remixicon/react";
import { TeamData } from "../../assets/data/data";

const Team = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-5 px-10 py-20 bg-[linear-gradient(90deg,rgba(172,228,250,0.51)_0%,rgba(237,221,83,0.44)_37%,rgba(111,153,217,0.7)_100%)]">
      <h2 className="text-gray-500 uppercase">Team</h2>
      <h1 className=" text-4xl md:text-5xl font-bold">Meet Our Team</h1>
      <p className="text-gray-700 text-center mt-10 w-2/3">
        Behind every great experience is a team driven by passion and
        creativity. We work together to make discovering books easier, create a
        welcoming reading platform, and bring our love of literature closer to
        readers everywhere.{" "}
      </p>
      <div className="w-full grid grid-col1 md:grid-cols-3  gap-10 mt-10 ">
        {TeamData.map((item) => (
          <div
            className="w-full relative flex justify-center overflow-hidden  group"
            key={item.id}
          >
            <div className="w-[300px] h-[300px]">
              <img className="rounded-lg w-full" src={item.image} alt="" />
            </div>
            <div className="absolute w-[300px] h-[300px] p-10   bg-black/50 group-hover:bottom-0 transition-all duration-500 ease-in-out  -bottom-80 rounded-lg ">
              <h2 className="text-white mb-5 text-2xl">{item.name}</h2>
              <p className="text-gray-300 mb-20">{item.role}</p>
              <div className="flex gap-3 items-center">
                <a href="" className="p-3 bg-gray-200 rounded-full">
                  <RiFacebookLine size={17} />
                </a>
                <a href="" className="p-3 bg-gray-200 rounded-full">
                  <RiTwitterXLine size={17} />
                </a>
                <a href="" className="p-3 bg-gray-200 rounded-full">
                  <RiInstagramLine size={17} />
                </a>
                <a href="" className="p-3 bg-gray-200 rounded-full">
                  <RiLinkedinLine size={17} />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Team;
