import React from "react";
import creative_image from "../../assets/images/books-creativity.jpg";
import {
  Download,
  Eye,
  Heart,
  MessageSquareText,
  Share,
  Share2,
  Star,
} from "lucide-react";
import { Button } from "../../components/ui/button";
const OpenBook = () => {
  return (
    <div className="my-16 px-6 md:px-16 grid grid-cols-1 md:grid-cols-4 gap-4">
      <div className="left md:col-span-1">
        <div className="cover w-full mx-auto p-4  border-1 border-gray-300 rounded-md overflow-hidden">
          <img className="w-full h-auto" src={creative_image} alt="" />
        </div>
        <div className="actions my-3">
          <div className="flex gap-2 ">
            <Button className="text-black px-6 py-5 bg-transparent border-gray-300 hover:bg-gray-300">
              Read
              <Eye strokeWidth={1.75} />
            </Button>
            <Button className="text-black px-6 py-5 bg-transparent border-gray-300 hover:bg-gray-300">
              add to favorite
              <Heart strokeWidth={1.75} />
            </Button>
          </div>
          <div className="my-3">
            <Button className="text-white w-full px-6 py-5 bg-blue-800 hover:bg-blue-900">
              Download
              <Download strokeWidth={1.75} />
            </Button>
          </div>
          <div className="my-3 flex justify-center gap-2 items-center">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={24}
                // fill={star <= item.stars ? "#f59e0b" : "none"}
                stroke="#f59e0b"
              />
            ))}
          </div>
          <div className="my-3 flex justify-between gap-2 items-center">
            <Button className="text-black  px-8 py-5 bg-transparent border-gray-300 hover:bg-gray-300">
              critique
              <MessageSquareText strokeWidth={1.75} />
            </Button>
            <Button className="text-black px-8 py-5 bg-transparent border-gray-300 hover:bg-gray-300">
              share
              <Share2 strokeWidth={1.75} />
            </Button>
          </div>
        </div>
      </div>
      <div className="right md:col-span-3">
        <div className="nav">
          <ul>
            <li>
              <a href="#">aprecu</a>
            </li>
            <li>
              <a href="#">details</a>
            </li>
            <li>
              <a href="#">critique</a>
            </li>
            <li>
              <a href="#">aprecu</a>
            </li>
            <li>
              <a href="#">aprecu</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default OpenBook;
