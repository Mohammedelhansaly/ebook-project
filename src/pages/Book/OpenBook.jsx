import React, { useEffect, useRef, useState } from "react";
import {
  Download,
  Eye,
  Heart,
  MessageSquareText,
  Share2,
  Star,
  BookOpen,
  ExternalLink,
  LoaderCircle,
  X,
} from "lucide-react";

import { Button } from "../../components/ui/button";
import BestBooks from "../../sections/bestbook/BestBooks";
import { useParams } from "react-router-dom";
import axios from "axios";
import Newsletter from "../../sections/newsletter/Newsletter";
import { ClipLoader } from "react-spinners";

const OpenBook = () => {
  const { id } = useParams();

  // Sections navigation
  const section = useRef([]);
  const [activeSection, setActiveSection] = useState(0);

  const scrollToSection = (nb) => {
    section.current[nb]?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // Book information
  const [bookDetails, setBookDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Digital book information
  const [digitalBook, setDigitalBook] = useState(null);
  const [checkingAvailability, setCheckingAvailability] = useState(true);

  // Reader
  const [showReader, setShowReader] = useState(false);

  // Downloads
  const [downloads, setDownloads] = useState([]);
  const [checkingDownloads, setCheckingDownloads] = useState(false);

  // Navigation
  const [activeSubNav, setActiveSubNav] = useState(false);

  // Extract Internet Archive identifier from itemURL
  const extractIdentifier = (itemURL) => {
    if (!itemURL) return null;

    try {
      const url = new URL(itemURL);
      const parts = url.pathname.split("/").filter(Boolean);

      const streamIndex = parts.indexOf("stream");
      const detailsIndex = parts.indexOf("details");

      if (streamIndex !== -1 && parts[streamIndex + 1]) {
        return decodeURIComponent(parts[streamIndex + 1]);
      }

      if (detailsIndex !== -1 && parts[detailsIndex + 1]) {
        return decodeURIComponent(parts[detailsIndex + 1]);
      }

      return null;
    } catch {
      return null;
    }
  };

  // Fetch book information

  
  const getBookDetails = async (workId) => {
    try {
      setLoading(true);
      setCheckingAvailability(true);
      setError("");

      setDigitalBook(null);
      setDownloads([]);
      setShowReader(false);

      const [workRes, ratingsRes, editionsRes] = await Promise.all([
        axios.get(`https://openlibrary.org/works/${workId}.json`),

        axios.get(`https://openlibrary.org/works/${workId}/ratings.json`),

        axios.get(`https://openlibrary.org/works/${workId}/editions.json`, {
          params: {
            limit: 50,
          },
        }),
      ]);

      const work = workRes.data;
      const ratings = ratingsRes.data;
      const editions = editionsRes.data.entries || [];

      // Find an edition with an online reading option.
      let foundDigitalBook = null;

      // Check the first 15 editions to avoid excessive requests.
      for (const edition of editions.slice(0, 15)) {
        const editionId = edition.key?.split("/").pop();

        if (!editionId) continue;

        try {
          const volumeResponse = await axios.get(
            `https://openlibrary.org/api/volumes/brief/olid/${editionId}.json`,
          );

          const records = volumeResponse.data.records || {};

          // Check that the requested edition exists.
          const record = records[edition.key];

          if (!record) continue;

          const items = volumeResponse.data.items || [];

          const availableItem = items.find((item) => {
            const status = item.status?.toLowerCase();

            return item.itemURL && ["full access", "lendable"].includes(status);
          });

          if (availableItem) {
            const identifier = extractIdentifier(availableItem.itemURL);

            foundDigitalBook = {
              editionId,
              editionKey: edition.key,
              itemURL: availableItem.itemURL,
              identifier,
              status: availableItem.status,
            };

            // Prefer full access over borrowable.
            if (
              availableItem.status?.toLowerCase() === "full access" &&
              identifier
            ) {
              break;
            }
          }
        } catch (err) {
          console.log(`Edition ${editionId} unavailable`, err.message);
        }
      }

      setDigitalBook(foundDigitalBook);
      setCheckingAvailability(false);

      // Fetch authors
      const authors = await Promise.all(
        (work.authors || []).map(async (item) => {
          const authorId = item.author?.key?.split("/").pop();

          if (!authorId) return null;

          try {
            const authorRes = await axios.get(
              `https://openlibrary.org/authors/${authorId}.json`,
            );

            return authorRes.data;
          } catch {
            return null;
          }
        }),
      );

      // Extract metadata from the first edition containing each field.
      const editionWithPages = editions.find(
        (edition) => edition.number_of_pages,
      );

      const editionWithPublisher = editions.find(
        (edition) => edition.publishers?.length,
      );

      const editionWithLanguage = editions.find(
        (edition) => edition.languages?.length,
      );

      const editionWithISBN10 = editions.find(
        (edition) => edition.isbn_10?.length,
      );

      const editionWithISBN13 = editions.find(
        (edition) => edition.isbn_13?.length,
      );

      const editionWithWeight = editions.find((edition) => edition.weight);

      const editionWithFormat = editions.find(
        (edition) => edition.physical_format,
      );

      const editionWithDimensions = editions.find(
        (edition) => edition.physical_dimensions,
      );

      const editionWithClassification = editions.find(
        (edition) => edition.lc_classifications?.length,
      );

      const editionWithModified = editions.find(
        (edition) => edition.last_modified,
      );

      const languageKey = editionWithLanguage?.languages?.[0]?.key || "";

      const bookDetails = {
        title: work.title,

        work_id: work.key.split("/").pop(),

        publicationDate:
          editions.find((edition) => edition.publish_date)?.publish_date ||
          "Unknown",

        description:
          typeof work.description === "string"
            ? work.description
            : work.description?.value || "No description available.",

        authors: authors.filter(Boolean).map((author) => author.name),

        cover: work.covers?.[0]
          ? `https://covers.openlibrary.org/b/id/${work.covers[0]}-L.jpg`
          : null,

        rating: ratings.summary?.average ?? null,

        ratingsCount: ratings.summary?.count ?? 0,

        weight: editionWithWeight?.weight || "Unknown",

        number_of_pages: editionWithPages?.number_of_pages || "Unknown",

        language: languageKey,

        languageName: languageKey ? languageKey.split("/").pop() : "Unknown",

        isbn_10: editionWithISBN10?.isbn_10 || [],

        isbn_13: editionWithISBN13?.isbn_13 || [],

        last_modified: editionWithModified?.last_modified?.value || "Unknown",

        subjects: work.subjects || [],

        publisher: editionWithPublisher?.publishers?.[0] || "Unknown",

        physical_format: editionWithFormat?.physical_format || "Unknown",

        lc_classifications: editionWithClassification?.lc_classifications || [],

        physical_dimensions:
          editionWithDimensions?.physical_dimensions || "Unknown",
      };

      setBookDetails(bookDetails);
    } catch (error) {
      console.error("Error fetching book details:", error);

      setError("Unable to load this book. Please try again.");
    } finally {
      setLoading(false);
      setCheckingAvailability(false);
    }
  };

  // Load book when route changes
  useEffect(() => {
    getBookDetails(id);
  }, [id]);

  // Scroll navigation
  useEffect(() => {
    const handleScroll = () => {
      setActiveSubNav(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const [isFullscreen, setIsFullscreen] = useState(false);
  // Fetch authorized PDF / EPUB files
  const getDownloads = async (identifier) => {
    if (!identifier) return;

    try {
      setCheckingDownloads(true);

      const response = await axios.get(
        `https://archive.org/metadata/${encodeURIComponent(identifier)}`,
      );

      const files = response.data?.files || [];

      const availableFiles = files
        .filter((file) => {
          const name = file.name?.toLowerCase() || "";
          const format = file.format?.toLowerCase() || "";

          const isPDF = name.endsWith(".pdf");
          const isEPUB = name.endsWith(".epub");

          const validFormat = format.includes("pdf") || format.includes("epub");

          return (isPDF || isEPUB) && validFormat && !file.private;
        })
        .map((file) => ({
          name: file.name,

          format: file.name.toLowerCase().endsWith(".pdf") ? "PDF" : "EPUB",

          url:
            `https://archive.org/download/${encodeURIComponent(identifier)}/` +
            file.name.split("/").map(encodeURIComponent).join("/"),
        }));

      setDownloads(availableFiles);
    } catch (error) {
      console.error("Error fetching downloads:", error);
      setDownloads([]);
    } finally {
      setCheckingDownloads(false);
    }
  };

  // Check downloads only for full-access books
  useEffect(() => {
    if (
      digitalBook?.status?.toLowerCase() === "full access" &&
      digitalBook?.identifier
    ) {
      getDownloads(digitalBook.identifier);
    } else {
      setDownloads([]);
    }
  }, [digitalBook]);

  // Loading
  if (loading) {
    return (
      <div className="w-full h-[60vh] flex justify-center items-center">
        <ClipLoader color="blue" size={44} speedMultiplier={0.5} />
      </div>
    );
  }

  // Error
  if (error || !bookDetails) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <p className="text-red-500">{error || "Book not found"}</p>

        <Button onClick={() => getBookDetails(id)}>Try again</Button>
      </div>
    );
  }

  const isFullAccess = digitalBook?.status?.toLowerCase() === "full access";

  const isLendable = digitalBook?.status?.toLowerCase() === "lendable";

  return (
    <>
      <div className="my-16 px-6 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* LEFT SIDE */}
          <div className="left md:col-span-1 p-4">
            <div className="w-50 mb-10 h-70 md:w-full md:h-auto mx-auto overflow-hidden">
              <img
                className="w-full"
                src={bookDetails.cover}
                alt={bookDetails.title}
              />
            </div>

            {/* ACTIONS */}
            <div className="actions my-3">
              <div className="flex justify-between gap-2">
                <Button
                  onClick={() => {
                    if (isFullAccess && digitalBook?.identifier) {
                      setShowReader(true);

                      setTimeout(() => {
                        document.getElementById("book-reader")?.scrollIntoView({
                          behavior: "smooth",
                        });
                      }, 100);
                    } else if (isLendable && digitalBook?.itemURL) {
                      window.open(
                        digitalBook.itemURL,
                        "_blank",
                        "noopener,noreferrer",
                      );
                    }
                  }}
                  disabled={
                    checkingAvailability || (!isFullAccess && !isLendable)
                  }
                  className="text-black w-[33%] md:w-auto px-6 md:px-4 py-5 bg-transparent border border-gray-300 hover:bg-gray-300"
                >
                  <Eye strokeWidth={1.75} />
                  Read
                </Button>

                <Button className="text-black w-[63%] md:w-auto px-6 md:px-4 py-5 bg-transparent border border-gray-300 hover:bg-gray-300">
                  <Heart strokeWidth={1.75} />
                  Add to favorite
                </Button>
              </div>

              {/* DOWNLOAD */}
              <div className="my-3">
                {isFullAccess && downloads.length > 0 ? (
                  <div className="flex flex-col gap-2">
                    {downloads.map((file) => (
                      <a
                        key={file.name}
                        href={file.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center text-sm justify-center gap-2 w-full px-6 py-3 bg-blue-800 text-white rounded-md hover:bg-blue-900"
                      >
                        <Download size={18} />
                        Download {file.format}
                      </a>
                    ))}
                  </div>
                ) : (
                  <Button
                    disabled
                    className="text-white w-full px-6 py-5 bg-blue-800 hover:bg-blue-900 disabled:opacity-50"
                  >
                    <Download strokeWidth={1.75} />

                    {checkingAvailability || checkingDownloads
                      ? "Checking..."
                      : "Download unavailable"}
                  </Button>
                )}
              </div>

              <div className="my-3 flex justify-between gap-2 items-center">
                <Button className="text-black w-[48%] md:w-auto px-6 py-5 bg-transparent border border-gray-300 hover:bg-gray-300">
                  <MessageSquareText strokeWidth={1.75} />
                  Critique
                </Button>

                <Button className="text-black w-[48%] md:w-auto px-6 py-5 bg-transparent border border-gray-300 hover:bg-gray-300">
                  <Share2 strokeWidth={1.75} />
                  Share
                </Button>
              </div>
            </div>

            {/* AVAILABILITY */}
            <div className="mt-6 p-4 rounded-lg bg-gray-50">
              <h3 className="font-semibold mb-2">Digital availability</h3>

              {checkingAvailability ? (
                <p className="text-sm text-gray-500">
                  Checking availability...
                </p>
              ) : isFullAccess ? (
                <p className="text-sm text-green-700">Full access available</p>
              ) : isLendable ? (
                <p className="text-sm text-blue-700">Borrowing available</p>
              ) : (
                <p className="text-sm text-gray-500">
                  No verified digital copy found.
                </p>
              )}

              {digitalBook?.identifier && (
                <a
                  href={`https://archive.org/details/${encodeURIComponent(
                    digitalBook.identifier,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 mt-3 text-sm text-blue-700"
                >
                  View source
                  <ExternalLink size={14} />
                </a>
              )}
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="right md:ml-10 md:col-span-3 p-4">
            {/* SUB NAVIGATION */}
            <div
              className={
                activeSubNav
                  ? "fixed top-0 max-sm:left-0 p-4 w-full z-50 bg-white shadow-md"
                  : ""
              }
            >
              <ul className="flex gap-6 md:gap-10 items-center justify-between md:justify-start text-gray-600 font-semibold cursor-pointer">
                {["aprecu", "details", "critique", "similaire"].map(
                  (item, index) => (
                    <li
                      key={item}
                      className={
                        "cursor-pointer px-3 py-2 " +
                        (activeSection === index
                          ? "bg-blue-800 text-white rounded-md"
                          : "")
                      }
                      onClick={() => {
                        scrollToSection(index);
                        setActiveSection(index);
                      }}
                    >
                      <p className="text-sm">{item}</p>
                    </li>
                  ),
                )}
              </ul>
            </div>

            {/* BOOK OVERVIEW */}
            <div className="content" ref={(el) => (section.current[0] = el)}>
              <p className="text-sm my-3 text-gray-600">
                {bookDetails.subjects.slice(0, 3).join(", ")}
              </p>

              <h1 className="text-3xl font-semibold my-4">
                {bookDetails.title}
              </h1>

              <p className="text-sm my-3 text-gray-600">
                par{" "}
                <a href="#" className="text-blue-800 underline">
                  {bookDetails.authors.join(", ") || "Unknown author"}
                </a>
              </p>

              {/* RATINGS */}
              <div className="flex gap-3 items-center justify-start my-3">
                <div className="my-3 flex justify-center gap-1 items-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={20}
                      fill={
                        star <= (bookDetails.rating || 0) ? "#f59e0b" : "none"
                      }
                      stroke="#f59e0b"
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <p className="text-sm text-gray-600">
                    {bookDetails.rating != null
                      ? Number(bookDetails.rating).toFixed(1)
                      : "No rating"}{" "}
                    ({bookDetails.ratingsCount} évaluations)
                  </p>
                </div>
              </div>

              {/* DESCRIPTION */}
              <p className="desc text-sm text-gray-600">
                {bookDetails.description}
              </p>

              {/* BOOK METADATA */}
              <div className="my-6 flex flex-col md:flex-row justify-between items-center gap-3">
                <div className="date min-h-26 w-full md:w-1/4 p-4 border border-gray-200 rounded-lg text-center">
                  <p className="text-sm text-gray-600">Date de publication</p>

                  <h2 className="mt-2">{bookDetails.publicationDate}</h2>
                </div>

                <div className="éditeur min-h-26 w-full md:w-1/4 p-4 border border-gray-200 rounded-lg text-center">
                  <p className="text-sm text-gray-600">Éditeur</p>

                  <h2 className="mt-2">{bookDetails.publisher}</h2>
                </div>

                <div className="langue min-h-26 w-full md:w-1/4 p-4 border border-gray-200 rounded-lg text-center">
                  <p className="text-sm text-gray-600">Langue</p>

                  <h2 className="mt-2">{bookDetails.languageName}</h2>
                </div>

                <div className="pages min-h-26 w-full md:w-1/4 p-4 border border-gray-200 rounded-lg text-center">
                  <p className="text-sm text-gray-600">Pages</p>

                  <h2 className="mt-2">{bookDetails.number_of_pages}</h2>
                </div>
              </div>

              <p className="text-sm text-gray-600">
                Previews available in: {bookDetails.languageName}
              </p>

              {/* BOOK DETAILS */}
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
                      {bookDetails.physical_format}
                    </p>
                  </li>

                  <li className="flex items-center gap-10 my-3">
                    <p className="text-xs text-gray-600 w-26">
                      Nombre de pages
                    </p>

                    <p className="text-sm text-gray-800">
                      {bookDetails.number_of_pages}
                    </p>
                  </li>

                  <li className="flex items-center gap-10 my-3">
                    <p className="text-xs text-gray-600 w-26">Dimensions</p>

                    <p className="text-sm text-gray-800">
                      {bookDetails.physical_dimensions}
                    </p>
                  </li>

                  <li className="flex items-center gap-10 my-3">
                    <p className="text-xs text-gray-600 w-26">Poids</p>

                    <p className="text-sm text-gray-800">
                      {bookDetails.weight}
                    </p>
                  </li>
                </ul>

                <h3 className="text-lg my-6">Identifiants de l'édition</h3>

                <ul>
                  <li className="flex items-center gap-10 my-3">
                    <p className="text-xs text-gray-600 w-26">ISBN 10</p>

                    <p className="text-sm text-gray-800">
                      {bookDetails.isbn_10.join(", ") || "Unknown"}
                    </p>
                  </li>

                  <li className="flex items-center gap-10 my-3">
                    <p className="text-xs text-gray-600 w-26">ISBN 13</p>

                    <p className="text-sm text-gray-800">
                      {bookDetails.isbn_13.join(", ") || "Unknown"}
                    </p>
                  </li>

                  <li className="flex items-center gap-10 my-3">
                    <p className="text-xs text-gray-600 w-26">OCLC/WorldCat</p>

                    <p className="text-sm text-gray-800">
                      {bookDetails.lc_classifications.join(", ") || "Unknown"}
                    </p>
                  </li>
                </ul>

                <h3 className="text-lg my-6">Identifiants de l'œuvre</h3>

                <ul>
                  <li className="flex items-center gap-10 my-3">
                    <p className="text-xs text-gray-600 w-26">Work ID</p>

                    <p className="text-sm text-gray-800">
                      {bookDetails.work_id}
                    </p>
                  </li>
                </ul>

                {/* COMMUNITY REVIEWS */}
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

        {/* BOOK READER */}
        {showReader && isFullAccess && digitalBook?.identifier && (
          <div id="book-reader" className="mt-16 w-full">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-semibold">
                Read {bookDetails.title}
              </h2>

              <Button onClick={() => setShowReader(false)} variant="outline">
                <X size={18} />
                Close reader
              </Button>
            </div>

            <iframe
              src={
                `https://archive.org/stream/` +
                `${encodeURIComponent(digitalBook.identifier)}?ui=embed`
              }
              title={`BookReader - ${bookDetails.title}`}
              className="w-full h-[750px] border rounded-xl"
              allowFullScreen
              loading="lazy"
            />
          </div>
        )}
      </div>

      {/* SIMILAR BOOKS */}
      <div ref={(el) => (section.current[3] = el)}>
        <BestBooks />
      </div>

      <Newsletter />
    </>
  );
};

export default OpenBook;
