import React, { useEffect, useRef, useState } from "react";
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
  const section = useRef([null]);
  const [activeSection, setActiveSection] = useState(0);
  const scrollToSection = (nb) => {
    section.current[nb].scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const { id } = useParams();

  const getBookDetails = async (id) => {
    try {
      const [workRes, ratingsRes, editionsRes] = await Promise.all([
        axios.get(`https://openlibrary.org/works/${id}.json`),
        axios.get(`https://openlibrary.org/works/${id}/ratings.json`),
        axios.get(`https://openlibrary.org/works/${id}/editions.json`),
      ]);

      const work = workRes.data;
      const ratings = ratingsRes.data;
      const editions = editionsRes.data;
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
        work_id: work.key.split("/").pop(),
        publicationDate:
          editions.entries.find((edition) => edition.publish_date)
            ?.publish_date || "Unknown",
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
        weight:
          editions.entries?.find((edition) => edition.weight)?.weight ||
          "Unknown",
        number_of_pages:
          editions.entries.find((edition) => edition.number_of_pages)
            ?.number_of_pages || "Unknown",
        language:
          editions.entries?.find((edition) => edition.languages)?.languages?.[0]
            ?.key || "Unknown",
        isbn_10:
          editions.entries?.find((edition) => edition.isbn_10)?.isbn_10 || [],
        isbn_13:
          editions.entries?.find((edition) => edition.isbn_13)?.isbn_13 || [],
        last_modified:
          editions.entries?.find((edition) => edition.last_modified)
            ?.last_modified?.value || "Unknown",
        subjects: work.subjects || [],
        publisher:
          editions.entries?.find((edition) => edition.publishers)
            ?.publishers?.[0] || "Unknown",
        physical_format:
          editions.entries?.find((edition) => edition.physical_format)
            ?.physical_format || "Unknown",

        lc_classifications:
          editions.entries?.find((edition) => edition.lc_classifications)
            ?.lc_classifications || [],
        physical_dimensions:
          editions.entries?.find((edition) => edition.physical_dimensions)
            ?.physical_dimensions || "Unknown",
      };

      return bookDetails;
    } catch (error) {
      console.error("Error fetching book details:", error);
    }
  };

  const [bookDetails, setBookDetails] = useState(null);

  const headerRef = useRef(null);
  const [activeSubNav, setActiveSubNav] = useState(false);
  useEffect(() => {
    getBookDetails(id).then((details) => setBookDetails(details));

    window.addEventListener("scroll", () => {
      if (
        document.body.scrollTop > 80 ||
        document.documentElement.scrollTop > 80
      ) {
        setActiveSubNav(true);
      } else {
        setActiveSubNav(false);
      }
    });
  }, [id]);
  return (
    <>
      <div className="my-16 px-6 md:px-16 ">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="left md:col-span-1 p-4">
            <div className="w-50 mb-10 h-70 md:w-full md:h-auto  mx-auto overflow-hidden">
              <img className="w-full" src={bookDetails?.cover} alt="" />
            </div>
            <div className="actions my-3">
              <div className="flex justify-between gap-2 ">
                <Button className="text-black w-[33%] md:w-auto px-6 md:px-4 py-5 bg-transparent border-gray-300 hover:bg-gray-300">
                  <Eye strokeWidth={1.75} />
                  Read
                </Button>
                <Button className="text-black w-[63%] md:w-auto px-6 md:px-4 py-5 bg-transparent border-gray-300 hover:bg-gray-300">
                  <Heart strokeWidth={1.75} /> add to favorite
                </Button>
              </div>
              <div className="my-3">
                <Button className="text-white w-full px-6 py-5 bg-blue-800 hover:bg-blue-900">
                  <Download strokeWidth={1.75} /> Download
                </Button>
              </div>
              <div className="my-3 flex justify-between gap-2  items-center">
                <Button className="text-black w-[48%] md:w-auto  px-6 py-5 bg-transparent border-gray-300 hover:bg-gray-300">
                  <MessageSquareText strokeWidth={1.75} />
                  critique
                </Button>
                <Button className="text-black w-[48%] md:w-auto px-6 py-5 bg-transparent border-gray-300 hover:bg-gray-300">
                  <Share2 strokeWidth={1.75} />
                  share
                </Button>
              </div>
            </div>
          </div>
          <div className="right md:ml-10 md:col-span-3 p-4">
            <div className={
              activeSubNav
                    ? "fixed top-0 max-sm:left-0 p-4 w-full z-50 bg-white shadow-md"
                    : ""}>
              <ul
                className={
                  "flex  gap-6 md:gap-10 items-center justify-between md:justify-start text-gray-600 font-semibold cursor-pointer"}
              >
                <li
                  className={
                    "cursor-pointer px-3 py-2 " +
                    (activeSection === 0
                      ? "bg-blue-800 text-white rounded-md"
                      : "")
                  }
                  onClick={() => (scrollToSection(0), setActiveSection(0))}
                >
                  <p className="text-sm">aprecu</p>
                </li>
                <li
                  className={
                    "cursor-pointer px-3 py-2 " +
                    (activeSection === 1
                      ? "bg-blue-800 text-white rounded-md"
                      : "")
                  }
                  onClick={() => (scrollToSection(1), setActiveSection(1))}
                >
                  <p className="text-sm">details</p>
                </li>
                <li
                  className={
                    "cursor-pointer px-3 py-2 " +
                    (activeSection === 2
                      ? "bg-blue-800 text-white rounded-md"
                      : "")
                  }
                  onClick={() => (scrollToSection(2), setActiveSection(2))}
                >
                  <p className="text-sm">critique</p>
                </li>
                <li
                  className={
                    "cursor-pointer px-3 py-2 " +
                    (activeSection === 3
                      ? "bg-blue-800 text-white rounded-md"
                      : "")
                  }
                  onClick={() => (scrollToSection(3), setActiveSection(3))}
                >
                  <p className="text-sm">similaire</p>
                </li>
              </ul>
            </div>
            <div className="content" ref={(el) => (section.current[0] = el)}>
              <p className="text-sm my-3 text-gray-600">
                {bookDetails?.subjects?.slice(0, 3).join(", ")}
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
                      fill={star <= bookDetails?.rating ? "#f59e0b" : "none"}
                      stroke="#f59e0b"
                    />
                  ))}
                </div>
                <div className="flex  items-center gap-2">
                  <p className="text-sm text-gray-600">
                    {bookDetails?.rating.toFixed(1)} (
                    {bookDetails?.ratingsCount} évaluations)
                  </p>
                  <p className="text-sm text-gray-600">. 225 Envie de lire</p>
                </div>
              </div>
              <p className="desc text-sm text-gray-600 ">
                {bookDetails?.description}
              </p>
              <div className="my-6 flex flex-col md:flex-row  justify-between items-center gap-3">
                <div className="date h-26 w-full md:w-1/4 p-4 border-gray-200 border-1 rounded-lg text-center">
                  <p className="text-sm text-gray-600">Date de publication</p>
                  <h2 className="mt-2">{bookDetails?.publicationDate}</h2>
                </div>
                <div className="Éditeur h-26  w-full md:w-1/4 p-4 border-gray-200 border-1 rounded-lg text-center">
                  <p className="text-sm text-gray-600">Éditeur</p>
                  <h2 className="mt-2">{bookDetails?.publisher}</h2>
                </div>
                <div className="langue h-26  w-full md:w-1/4 p-4 border-gray-200 border-1 rounded-lg text-center">
                  <p className="text-sm text-gray-600">Langue</p>
                  <h2 className="mt-2">{bookDetails?.language.slice(11)}</h2>
                </div>
                <div className="Pages h-26 w-full md:w-1/4 p-4 border-gray-200 border-1 rounded-lg text-center">
                  <p className="text-sm text-gray-600">Pages</p>
                  <h2 className="mt-2">{bookDetails?.number_of_pages}</h2>
                </div>
              </div>
              <p className="text-sm text-gray-600">
                Previews available in: {bookDetails?.language.slice(11)}
              </p>
              <div
                className="bookDetail my-6"
                ref={(el) => (section.current[1] = el)}
              >
                <h2 className="text-xl">Détails du livre</h2>
                <h3 className="text-lg my-6">L'objet physique</h3>
                <ul>
                  <li className="flex items-center gap-10 my-3">
                    <p className="text-xs text-gray-600 w-26">Format</p>
                    <p className="text-sm text-gray-800">
                      {bookDetails?.physical_format}
                    </p>
                  </li>
                  <li className="flex items-center gap-10 my-3">
                    <p className="text-xs text-gray-600 w-26">
                      Nombre de pages
                    </p>
                    <p className="text-sm text-gray-800">
                      {bookDetails?.number_of_pages}
                    </p>
                  </li>
                  <li className="flex items-center gap-10 my-3">
                    <p className="text-xs text-gray-600 w-26">Dimensions</p>
                    <p className="text-sm text-gray-800">
                      {bookDetails?.physical_dimensions}
                    </p>
                  </li>
                  <li className="flex items-center gap-10 my-3">
                    <p className="text-xs text-gray-600 w-26">Poids</p>
                    <p className="text-sm text-gray-800">
                      {bookDetails?.weight}
                    </p>
                  </li>
                </ul>
                <h3 className="text-lg my-6">Identifiants de l'édition</h3>
                <ul>
                  <li className="flex items-center gap-10 my-3">
                    <p className="text-xs text-gray-600 w-26">ISBN 10</p>
                    <p className="text-sm text-gray-800">
                      {bookDetails?.isbn_10}
                    </p>
                  </li>
                  <li className="flex items-center gap-10 my-3">
                    <p className="text-xs text-gray-600 w-26">ISBN 13</p>
                    <p className="text-sm text-gray-800">
                      {bookDetails?.isbn_13}
                    </p>
                  </li>
                  <li className="flex items-center gap-10 my-3">
                    <p className="text-xs text-gray-600 w-26">OCLC/WorldCat</p>
                    <p className="text-sm text-gray-800">
                      {bookDetails?.lc_classifications?.join(", ")}
                    </p>
                  </li>
                </ul>
                <h3 className="text-lg my-6">Identifiants de l'œuvre</h3>
                <ul>
                  <li className="flex items-center gap-10 my-3">
                    <p className="text-xs text-gray-600 w-26">Work ID</p>
                    <p className="text-sm text-gray-800">
                      {bookDetails?.work_id}
                    </p>
                  </li>{" "}
                </ul>

                <h3
                  className="text-lg my-6"
                  ref={(el) => (section.current[2] = el)}
                >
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
      <div ref={(el) => (section.current[3] = el)}>
        <BestBooks />
      </div>
      <Newsletter />
    </>
  );
};

export default OpenBook;
