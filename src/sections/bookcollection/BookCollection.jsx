import axios from "axios";
import React, { useEffect, useState } from "react";
import Book from "../../features/book/BookItem";
import { ClipLoader } from "react-spinners";
import { Button } from "../../components/ui/button";
import BookItem from "../../features/book/BookItem";

const BookCollection = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const getBookCollection = async () => {
    await axios
      .get("https://openlibrary.org/search.json", {
        params: {
          q: "subject:fiction",
          limit: 12,
          fields: "key,title,author_name,cover_i, ratings_average",
        },
      })
      .then((res) => {
        const books = res.data.docs.map((book) => ({
          id: book.key,
          title: book.title,
          rating: book.ratings_average
            ? book.ratings_average.toFixed(1)
            : "N/A",
          cover: book.cover_i
            ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
            : null,
        }));
        setData(books);
        console.log(books);
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    getBookCollection();
  }, []);
  return (
    <div className="my-12 mt-36 px-6 md:px-16 ">
      <div className=" flex items-center justify-between">
        <h2 className="text-2xl md:text-4xl font-semibold text-black ">
          Books Collection
        </h2>
        <Button className="text-white px-6 py-5 bg-blue-800 hover:bg-blue-900">
          View All
        </Button>
      </div>
      {!loading ? (
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 my-10">
          {data.map((book) => (
            <BookItem key={book.id} book={book} />
          ))}
        </div>
      ) : (
        <div className="w-full h-20 flex justify-center items-center">
          {" "}
          <ClipLoader color="blue" size={44} speedMultiplier={0.5} />{" "}
        </div>
      )}
    </div>
  );
};

export default BookCollection;
