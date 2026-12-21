import React, { useEffect, useState } from "react";
import { Button } from "../../components/ui/button";
import axios from "axios";
import Book from "../../features/book/BookItem";
import { ClipLoader } from "react-spinners";
import BookItem from "../../features/book/BookItem";

const BestBooks = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchData = async () => {
    await axios
      .get("https://openlibrary.org/search.json", {
        params: {
          q: "books",
          sort: "rating",
          limit: 6,
          fields:
            "key,title,author_name,cover_i,first_publish_year,ratings_average,ratings_count",
        },
      })
      .then((res) => {
        const books = res.data.docs.map((book) => ({
          id: book.key,
          title: book.title,
          author: book.author_name,
          cover: book.cover_i
            ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
            : null,
          year: book.first_publish_year,
          ratings_count: book.ratings_count,
          rating: book.ratings_average
            ? book.ratings_average.toFixed(1)
            : "N/A",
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
    fetchData();
  }, []);

  return (
    <div className="my-16 px-6 md:px-16 ">
      <div className=" flex items-center justify-between">
        <h2 className="text-2xl md:text-4xl font-semibold text-black ">
          Best Rating Books
        </h2>
        <Button className="text-white px-6 py-5 bg-blue-800 hover:bg-blue-900">
          View All
        </Button>
      </div>
      {!loading ? (
        <div className="my-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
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

export default BestBooks;
