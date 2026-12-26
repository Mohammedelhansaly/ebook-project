import React, { useEffect, useState } from "react";
import SearchBar from "../../features/searchBar/SearchBar";
import BookItem from "../../features/book/BookItem";
import { ClipLoader } from "react-spinners";
import axios from "axios";
import ReactPaginateModule from "react-paginate";
import { ChevronLeft, ChevronRight } from "lucide-react";
import creative_image from "../../assets/images/books-creativity.jpg";
import creative_image2 from "../../assets/images/creative2.avif";
import creative_image3 from "../../assets/images/creative3.jpeg";
import creative_image4 from "../../assets/images/creative4.jpeg";
import creative_image5 from "../../assets/images/creative5.jpeg";
import Newsletter from "../../sections/newsletter/Newsletter";

const Book = () => {
  const [searchTerm, setSearchTerm] = useState("magic");
  const [data, setData] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [currentPage, setCurrentPage] = React.useState(0);
  const [totalbooks, setTotalbooks] = React.useState(0);
  const booksPerPage = 24;

  const ReactPaginate = ReactPaginateModule.default || ReactPaginateModule;



  const getBooks = async () => {
    setLoading(true);

    try {
      const res = await axios.get("https://openlibrary.org/search.json", {
        params: {
          q: searchTerm,
          limit: booksPerPage,
          page: currentPage + 1,
          fields: "key,title,author_name,cover_i,ratings_average",
        },
      });

      const books = res.data.docs.map((book) => ({
        id: book.key,
        title: book.title,
        rating: book.ratings_average ? book.ratings_average.toFixed(1) : "N/A",
        cover: book.cover_i
          ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
          : null,
      }));

      setTotalbooks(res.data.numFound);
      setData(books);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const pageCount = Math.ceil(totalbooks / 100 / booksPerPage);
  useEffect(() => {
    getBooks();
  }, [currentPage]);
  return (
    <>
      <div className="grid grid-cols-8 gap-4 my-16 px-6 md:px-16">
        <div className="col-span-2 hidden md:flex flex-col gap-4">
          <div>
            <img className="rounded-lg w-full" src={creative_image} alt="" />
          </div>
          <div>
            <img className="rounded-lg w-full" src={creative_image2} alt="" />
          </div>
          <div>
            <img className="rounded-lg w-full" src={creative_image3} alt="" />
          </div>
          <div>
            <img className="rounded-lg w-full" src={creative_image5} alt="" />
          </div>
        </div>

        <div className="col-span-8 md:col-span-6">
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} getBooks={getBooks} />

          {!loading ? (
            <>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-10">
                {data ? (
                  data.map((book) => <BookItem key={book.id} book={book} />)
                ) : (
                  <div className="col-span-8 flex justify-center items-center">
                    <p className="text-gray-500 text-lg">No books found.</p>
                  </div>
                )}
              </div>

              {pageCount > 1 && (
                <div className="flex justify-center items-center">
                  <ReactPaginate
                    pageCount={pageCount}
                    forcePage={currentPage}
                    onPageChange={({ selected }) => setCurrentPage(selected)}
                    previousLabel={<ChevronLeft />}
                    nextLabel={<ChevronRight />}
                    breakLabel="..."
                    containerClassName="flex justify-center items-center gap-3 my-12"
                    pageClassName="px-3 py-2 border rounded-md cursor-pointer"
                    activeClassName="bg-blue-600 text-white"
                    previousClassName="px-3 py-2 border rounded-md"
                    nextClassName="px-3 py-2 border rounded-md"
                    disabledClassName="opacity-40 cursor-not-allowed"
                    marginPagesDisplayed={2}
                    pageRangeDisplayed={3}
                  />
                </div>
              )}
            </>
          ) : (
            <div className="w-full h-20 flex justify-center items-center">
              <ClipLoader color="blue" size={44} speedMultiplier={0.5} />
            </div>
          )}
        </div>
      </div>
      <Newsletter />
    </>
  );
};

export default Book;
