import React, { useEffect } from "react";
import SearchBar from "../../features/searchBar/SearchBar";
import BookItem from "../../features/book/BookItem";
import { ClipLoader } from "react-spinners";
import axios from "axios";
import ReactPaginate, * as Paginate from "react-paginate";

const Book = () => {
  const [data, setData] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [currentPage, setCurrentPage] = React.useState(0);
  const [totalbooks, setTotalbooks] = React.useState(0);

  const booksPerPage = 12;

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
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const pageCount = Math.ceil(totalbooks / booksPerPage);

  useEffect(() => {
    getBooks();
  }, [currentPage]);
  console.log({
    ReactPaginate: typeof ReactPaginate,
    ClipLoader: typeof ClipLoader,
    BookItem: typeof BookItem,
  });
  return (
    <div className="grid grid-cols-8 gap-4 my-16 px-6 md:px-16">
      <div className="col-span-2">
        <div className="h-full bg-gray-200"></div>
      </div>

      <div className="col-span-6">
        {/* <SearchBar /> */}

        {!loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-10">
            {data.map((book) => (
              <BookItem key={book.id} book={book} />
            ))}
          </div>
        ) : (
          <div className="w-full h-20 flex justify-center items-center">
            <ClipLoader color="blue" size={44} speedMultiplier={0.5} />
          </div>
        )}

        {pageCount > 1 && (
          <ReactPaginate
            pageCount={pageCount}
            forcePage={currentPage}
            onPageChange={({ selected }) => setCurrentPage(selected)}
            previousLabel="Previous"
            nextLabel="Next"
            breakLabel="..."
            containerClassName="flex justify-center items-center gap-3 my-12"
            pageClassName="px-3 py-2 border rounded-md cursor-pointer"
            activeClassName="bg-blue-600 text-white"
            previousClassName="px-3 py-2 border rounded-md"
            nextClassName="px-3 py-2 border rounded-md"
            disabledClassName="opacity-40 cursor-not-allowed"
          />
        )}
      </div>
    </div>
  );
};

export default Book;
