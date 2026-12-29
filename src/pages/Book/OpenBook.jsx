import React, { useEffect, useState } from "react";
import creative_image from "../../assets/images/book1.jpg";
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
import BestBooks from "../../sections/bestbook/BestBooks";
import { useParams } from "react-router-dom";
import axios from "axios";
import Newsletter from "../../sections/newsletter/Newsletter";
const OpenBook = () => {
  const { id } = useParams();
  console.log(id);

  const getBookDetails = async (id) => {
    try {
      // Get work information and ratings
      const [workRes, ratingsRes, editionsRes] = await Promise.all([
        axios.get(`https://openlibrary.org/works/${id}.json`),
        axios.get(`https://openlibrary.org/works/${id}/ratings.json`),
        axios.get(`https://openlibrary.org/works/${id}/editions.json`),
      ]);

      console.log(workRes.data);
      const work = workRes.data;
      const ratings = ratingsRes.data;
      const editions = editionsRes.data;
      console.log("edition ", editions);
      // Get author information
      const authors = await Promise.all(
        (work.authors || []).map(async (item) => {
          const authorId = item.author.key.split("/").pop();

          const authorRes = await axios.get(
            `https://openlibrary.org/authors/${authorId}.json`,
          );

          return authorRes.data;
        }),
      );

      const bookDetails = {
        title: work.title,
        publicationDate: work.created?.value
          ? new Date(work.created.value).toLocaleDateString()
          : "Unknown",
        description:
          typeof work.description === "string"
            ? work.description
            : work.description?.value || "No description available",

        authors: authors.map((author) => author.name),

        cover: work.covers?.[0]
          ? `https://covers.openlibrary.org/b/id/${work.covers[0]}-L.jpg`
          : null,

        rating: ratings.summary?.average ?? null,
        ratingsCount: ratings.summary?.count ?? 0,

        subjects: work.subjects || [],
      };

      console.log(bookDetails);

      return bookDetails;
    } catch (error) {
      console.error("Error fetching book details:", error);
    }
  };

  const [bookDetails, setBookDetails] = useState(null);

  useEffect(() => {
    getBookDetails(id).then((details) => setBookDetails(details));
  }, [id]);
  return (
    <>
      <div className="my-16 px-6 md:px-16 ">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="left md:col-span-1 p-4">
            <div className="cover w-full  mx-auto overflow-hidden">
              <img className="w-full h-auto" src={bookDetails?.cover} alt="" />
            </div>
            <div className="actions my-3">
              <div className="flex gap-2 ">
                <Button className="text-black px-6 py-5 bg-transparent border-gray-300 hover:bg-gray-300">
                  <Eye strokeWidth={1.75} />
                  Read
                </Button>
                <Button className="text-black px-6 py-5 bg-transparent border-gray-300 hover:bg-gray-300">
                  <Heart strokeWidth={1.75} /> add to favorite
                </Button>
              </div>
              <div className="my-3">
                <Button className="text-white w-full px-6 py-5 bg-blue-800 hover:bg-blue-900">
                  <Download strokeWidth={1.75} /> Download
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
                <Button className="text-black  px-6 py-5 bg-transparent border-gray-300 hover:bg-gray-300">
                  <MessageSquareText strokeWidth={1.75} />
                  critique
                </Button>
                <Button className="text-black px-6 py-5 bg-transparent border-gray-300 hover:bg-gray-300">
                  <Share2 strokeWidth={1.75} />
                  share
                </Button>
              </div>
            </div>
          </div>
          <div className="right ml-10 md:col-span-3 p-4">
            <div className="nav">
              <ul className="flex gap-10 items-center justify-start text-gray-600 font-semibold">
                <li className="bg-blue-800 text-white px-3 py-2 rounded-md">
                  <a href="#" className="text-sm">
                    aprecu
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm">
                    details
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm">
                    critique
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm">
                    aprecu
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm">
                    aprecu
                  </a>
                </li>
              </ul>

              <div className="content">
                <p className="text-sm my-3 text-gray-600">
                  Une édition de The Thirty-Nine Steps (1915)
                </p>
                <h1 className="text-3xl font-semibold my-4">
                  {bookDetails?.title}
                </h1>
                <p className="text-sm my-3 text-gray-600">
                  par{" "}
                  <a href="" className="text-blue-800 underline">
                    {bookDetails?.authors?.join(", ")}
                  </a>{" "}
                </p>
                <div className="flex gap-3 items-center justify-start my-3">
                  <div className="my-3 flex justify-center gap-1 items-center">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={20}
                        // fill={star <= item.stars ? "#f59e0b" : "none"}
                        stroke="#f59e0b"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600">
                    3,8 (28 évaluations) . 225 Envie de lire . 21 En cours de
                    lecture . 56 A lu
                  </p>
                </div>
                <p className="desc text-sm text-gray-600 ">
                  {bookDetails?.description}
                </p>
                <div className="my-6 flex justify-between items-center gap-3">
                  <div className="date w-1/4 p-4 border-gray-200 border-1 rounded-lg text-center">
                    <p className="text-sm text-gray-600">Date de publication</p>
                    <h2 className="mt-2">{bookDetails?.publicationDate}</h2>
                  </div>
                  <div className="Éditeur w-1/4 p-4 border-gray-200 border-1 rounded-lg text-center">
                    <p className="text-sm text-gray-600">Éditeur</p>
                    <h2 className="mt-2">Editions Flammarion</h2>
                  </div>
                  <div className="langue w-1/4 p-4 border-gray-200 border-1 rounded-lg text-center">
                    <p className="text-sm text-gray-600">Langue</p>
                    <h2 className="mt-2">français</h2>
                  </div>
                  <div className="Pages w-1/4 p-4 border-gray-200 border-1 rounded-lg text-center">
                    <p className="text-sm text-gray-600">Pages</p>
                    <h2 className="mt-2">225</h2>
                  </div>
                </div>
                <p className="text-sm text-gray-600">
                  Previews available in: anglais français
                </p>
                <div className="bookDetail my-6">
                  <h2 className="text-xl">Détails du livre</h2>
                  <h3 className="text-lg my-6">L'objet physique</h3>
                  <ul>
                    <li className="flex items-center gap-10 my-3">
                      <p className="text-xs text-gray-600 w-26">Format</p>
                      <p className="text-sm text-gray-800">
                        Mass Market Paperback
                      </p>
                    </li>
                    <li className="flex items-center gap-10 my-3">
                      <p className="text-xs text-gray-600 w-26">
                        Nombre de pages
                      </p>
                      <p className="text-sm text-gray-800">225</p>
                    </li>
                    <li className="flex items-center gap-10 my-3">
                      <p className="text-xs text-gray-600 w-26">Dimensions</p>
                      <p className="text-sm text-gray-800">
                        6.1 x 4.3 x 0.6 pouces
                      </p>
                    </li>
                    <li className="flex items-center gap-10 my-3">
                      <p className="text-xs text-gray-600 w-26">Poids</p>
                      <p className="text-sm text-gray-800">6.4 onces</p>
                    </li>
                  </ul>
                  <h3 className="text-lg my-6">Identifiants de l'édition</h3>
                  <ul>
                    <li className="flex items-center gap-10 my-3">
                      <p className="text-xs text-gray-600 w-26">ISBN 10</p>
                      <p className="text-sm text-gray-800">2081641615</p>
                    </li>
                    <li className="flex items-center gap-10 my-3">
                      <p className="text-xs text-gray-600 w-26">ISBN 13</p>
                      <p className="text-sm text-gray-800">9782081641617</p>
                    </li>
                    <li className="flex items-center gap-10 my-3">
                      <p className="text-xs text-gray-600 w-26">
                        OCLC/WorldCat
                      </p>
                      <p className="text-sm text-gray-800">49678437</p>
                    </li>
                  </ul>
                  <h3 className="text-lg my-6">Identifiants de l'œuvre</h3>
                  <ul>
                    <li className="flex items-center gap-10 my-3">
                      <p className="text-xs text-gray-600 w-26">Work ID</p>
                      <p className="text-sm text-gray-800">OL76524W</p>
                    </li>{" "}
                  </ul>

                  <h3 className="text-lg my-6">
                    Critiques de la communauté (0)
                  </h3>
                  <p className="text-sm text-gray-600">
                    Aucune critique de la communauté n'a été enregistrée pour
                    cette œuvre.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <BestBooks />
      <Newsletter />
    </>
  );
};

export default OpenBook;
