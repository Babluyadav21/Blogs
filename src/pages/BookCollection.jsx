import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const BookCollection = () => {
  const books = [
    {
      id: 1,
      title: "The Great Adventure Trail To The Unknown",
      category: "Historical Fiction",
      rating: "4.5",
      image:
        "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600",
    },
    {
      id: 2,
      title: "Beyond The Cosmos Galactic Destiny",
      category: "Science Fiction",
      rating: "4.2",
      image:
        "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600",
    },
    {
      id: 3,
      title: "Mystery Of The Hidden Valley",
      category: "Mystery",
      rating: "4.8",
      image:
        "https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=600",
    },
    {
      id: 4,
      title: "The Last Kingdom",
      category: "Fantasy",
      rating: "4.6",
      image:
        "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=600",
    },
    {
      id: 5,
      title: "Future Of Humanity",
      category: "Technology",
      rating: "4.7",
      image:
        "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=600",
    },
  ];

  return (
    <section className="bg-[#f0fdf4] dark:bg-slate-900 py-16 lg:py-20 px-4 sm:px-6 lg:px-14 mt-14 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-20 items-start">
        {/* Left Content */}
        <div>
          <span className="text-[#6C8B2A] italic text-lg sm:text-xl">
            Book Collection
          </span>

          <h2 className="mt-6 text-2xl sm:text-3xl lg:text-4xl leading-tight font-light text-[#123A4A] dark:text-white">
            Discover All My Book Collection
            <br />
            You Were Looking For
          </h2>

          <p className="mt-6 text-base sm:text-lg text-[#4A4A4A] dark:text-slate-400 max-w-xl leading-relaxed">
            Incididunt ut labore et dolore magna aliqua. Ut enim ad minim
            veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
            ex ea commodo consequat duis nostrud exercitation ullamco.
          </p>

          <button className="mt-10 lg:mt-14 bg-green-400 text-white px-8 py-4 uppercase font-medium shadow-[6px_6px_0px_#bbf7d0] hover:translate-x-1 hover:translate-y-1 transition-all">
            View All
          </button>
        </div>

        {/* Right Cards */}
        <div className="w-full min-w-0 overflow-hidden">
          <Swiper
            modules={[Autoplay]}
            className="w-full"
            spaceBetween={20}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            loop={true}
            breakpoints={{
              0: {
                slidesPerView: 1,
                spaceBetween: 15,
              },
              640: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
            }}
          >
            {books.map((book) => (
              <SwiperSlide key={book.id}>
                <div className="px-2">
                  <div className="relative bg-[#93f9b6] rounded-lg p-3 sm:p-4">
                    {/* Rating */}
                    <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-md flex items-center gap-1 shadow-sm">
                      <span className="text-[#6C8B2A] text-sm font-medium">
                        {book.rating}
                      </span>
                      <span className="text-sm">★</span>
                    </div>

                    {/* Book Image */}
                    <img
                      src={book.image}
                      alt={book.title}
                      className="w-full max-w-[220px] h-[300px] sm:h-[340px] object-cover mx-auto shadow-2xl"
                    />
                  </div>

                  {/* Book Info */}
                  <div className="text-center mt-5">
                    <p className="italic text-[#6C8B2A] text-lg sm:text-xl">
                      {book.category}
                    </p>

                    <h3 className="mt-3 text-lg sm:text-xl leading-tight font-light text-[#123A4A] dark:text-white px-2 break-words line-clamp-2">
                      {book.title}
                    </h3>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default BookCollection;