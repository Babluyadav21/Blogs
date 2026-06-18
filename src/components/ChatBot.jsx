import { useState } from "react";

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState("");

  const chatbotData = {
    "Find Books": {
      "Latest Books":
        "Visit our Books Collection page to discover recently added books.",

      "Best Fiction Books":
        "Check our curated fiction collection with top-rated novels.",

      "Best Self-Help Books":
        "Explore our self-help category for personal growth recommendations.",
    },

    Writers: {
      "Popular Writers":
        "Browse our Writers section to discover famous authors and their works.",

      "New Writers":
        "Check out emerging writers featured on our platform.",

      "Writer Interviews":
        "Read exclusive interviews and insights from authors.",
    },

    "Blog Articles": {
      "Latest Articles":
        "Visit the homepage to see our latest published articles.",

      "Reading Tips":
        "Explore articles about improving reading habits and book summaries.",

      "Book Reviews":
        "Read detailed reviews of popular books from different genres.",
    },

    Newsletter: {
      "Subscribe Newsletter":
        "Go to the Newsletter page and enter your email address.",

      "Newsletter Benefits":
        "Get book recommendations, new article alerts, and exclusive content.",

      Unsubscribe:
        "You can unsubscribe anytime using the link in our emails.",
    },

    "Website Help": {
      "How to Search Books?":
        "Use the search bar in the navigation menu to find books quickly.",

      "How to Contact Us?":
        "Visit the Contact section in the footer.",

      "Report an Issue":
        "Use the contact form and describe the issue you're facing.",
    },
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 z-[9999] flex h-12 w-12 items-center justify-center rounded-full bg-green-500 text-lg text-white shadow-lg transition hover:scale-105 md:h-14 md:w-14 md:text-xl"
      >
        {isOpen ? "✕" : "💬"}
      </button>

      {/* Chat Box */}
      {isOpen && (
        <div
          className="
            fixed
            bottom-20
            right-3
            z-[9999]
            w-[calc(100vw-24px)]
            max-w-[380px]
            overflow-hidden
            rounded-2xl
            bg-white
            shadow-2xl
            sm:right-5
          "
        >
          {/* Header */}
          <div className="bg-green-500 p-4 sm:p-5 text-white">
            <h2 className="text-sm sm:text-base font-bold">
              Blog Assistant
            </h2>

            <p className="text-xs sm:text-sm opacity-90">
              How can I help you today?
            </p>
          </div>

          {/* Body */}
          <div
            className="
              h-[300px]
              sm:h-[310px]
              md:h-[380px]
              overflow-y-auto
              bg-gray-100
              p-3
              sm:p-4
            "
          >
            <div className="mb-4 inline-block rounded-xl bg-white px-4 py-3 text-xs sm:text-sm shadow">
              Please choose your concern.
            </div>

            {/* Categories */}
            {!selectedCategory && (
              <div className="space-y-3">
                {Object.keys(chatbotData).map((category) => (
                  <button
                    key={category}
                    onClick={() => {
                      setSelectedCategory(category);
                      setSelectedAnswer("");
                    }}
                    className="
                      w-full
                      rounded-xl
                      border
                      border-green-500
                      px-3
                      py-2
                      text-left
                      text-xs
                      sm:text-sm
                      text-green-500
                      hover:bg-green-50
                    "
                  >
                    {category}
                  </button>
                ))}
              </div>
            )}

            {/* Questions */}
            {selectedCategory && !selectedAnswer && (
              <div className="space-y-3">
                {Object.keys(chatbotData[selectedCategory]).map(
                  (question) => (
                    <button
                      key={question}
                      onClick={() =>
                        setSelectedAnswer(
                          chatbotData[selectedCategory][question]
                        )
                      }
                      className="
                        w-full
                        rounded-xl
                        border
                        border-green-500
                        px-3
                        py-2
                        text-left
                        text-xs
                        sm:text-sm
                        bg-green-500
                        hover:bg-green-50
                      "
                    >
                      {question}
                    </button>
                  )
                )}

                <button
                  onClick={() => {
                    setSelectedCategory(null);
                    setSelectedAnswer("");
                  }}
                  className="mt-3 text-xs sm:text-sm text-gray-500 hover:text-black"
                >
                  ← Back
                </button>
              </div>
            )}

            {/* Answer */}
            {selectedAnswer && (
              <div>
                <div className="rounded-xl bg-white p-3 sm:p-4 text-xs sm:text-sm shadow">
                  {selectedAnswer}
                </div>

                <button
                  onClick={() => {
                    setSelectedCategory(null);
                    setSelectedAnswer("");
                  }}
                  className="
                    mt-4
                    w-full
                    rounded-lg
                    bg-green-500
                    px-4
                    py-2
                    text-xs
                    sm:text-sm
                    text-white
                    hover:bg-green-500
                  "
                >
                  Ask Another Question
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}