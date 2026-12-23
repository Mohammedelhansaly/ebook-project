import React, { useEffect, useState } from "react";
import SearchBar from "../../features/searchBar/SearchBar";
import BookItem from "../../features/book/BookItem";
import { ClipLoader } from "react-spinners";
import axios from "axios";
import ReactPaginateModule from "react-paginate";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Book = () => {
  const [data, setData] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [currentPage, setCurrentPage] = React.useState(0);
  const [totalbooks, setTotalbooks] = React.useState(0);
  const booksPerPage = 24;

  const ReactPaginate = ReactPaginateModule.default || ReactPaginateModule;
  const controller = new AbortController();

  const getBooks = async () => {
    setLoading(true);

    try {
      const res = await axios.get("https://openlibrary.org/search.json", {
        params: {
          q: "subject:fiction",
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
      if (!axios.isCancel(err)) {
        console.error(err);
      }
    } finally {
      setLoading(false);
    }
  };

  const pageCount = Math.ceil(totalbooks / booksPerPage);
  useEffect(() => {
    getBooks();
  }, [currentPage]);
  return (
    <div className="grid grid-cols-8 gap-4 my-16 px-6 md:px-16">
      <div className="col-span-2">
        <div className="h-full bg-gray-200"></div>
      </div>

      <div className="col-span-6">
        <SearchBar />

        {!loading ? (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-10">
              {data.map((book) => (
                <BookItem key={book.id} book={book} />
              ))}
            </div>

            {pageCount > 1 && (
              <div className="flex justify-center items-center">
                <ReactPaginate
                  pageCount={pageCount / 100}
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
  );
};

export default Book;
