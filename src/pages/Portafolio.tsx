import React, { useEffect, useState } from "react";
import { motion as Motion } from "motion/react";
import type { MongoPost } from "../types/Posts";
import { cardAnimation, cardHover, cardsContainer } from "../effects/effectsTS";

function Portafolio() {
  const [posts, setPost] = useState<MongoPost[]>([]);

  useEffect(() => {
    let ignore = false;
    const fetchData = async () => {
      try {
        // const res = await fetch("http://localhost:4540/posts") ;
        // const res    = await fetch("http://13.58.219.169:5000/posts") ;
        const res = await fetch("https://joseplorenzini.com/api/posts");
        const data = await res.json();
        console.log(data);
        if (!ignore) setPost(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
    return () => {
      ignore = true;
    };
  }, []);

  return (
    <div>
      <h2 className="mb-8 text-center text-3xl font-bold tracking-tight text-[#b4fb51]">
        Portafolio
      </h2>
      {/* RESPONSIVE 3-COLUMN GRID SECTION (Original Section) */}
      <Motion.section
        className="mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.5,
          delay: 0.2 
          
        }}
      >
        <div className="mx-auto max-w-6xl px-0.5 py-5 text-gray-200">
          <h5 className="font-semibold text-white mb-6">My Projects</h5>
        </div>

        {/* Responsive Grid Setup */}
        <Motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={cardsContainer}
          initial="hidden"
          animate="visible"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {posts.length > 0 ? (
            posts.map((post) => (
              <Motion.article
                key={post._id || post.id}
                variants={cardAnimation}
                whileHover={cardHover}
                className="overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition duration-300 bg-[#242424]"
              >
                <div className="flex flex-col h-full">
                  <div className="h-48 overflow-hidden">
                    <img
                      className="w-full h-full object-cover"
                      src={
                        post.image ||
                        "https://via.placeholder.com/600x400?text=No+Image"
                      }
                      alt={post.title || "Post image"}
                    />
                  </div>
                  <div className="p-6 flex flex-col justify-between grow">
                    <div>
                      <div className="text-xs font-bold tracking-wider text-[#b4fb51] uppercase mb-1">
                        {post.category}
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2">
                        {post.title}
                      </h3>
                      <p className="mt-1 text-sm text-gray-300">
                        {post.description}
                      </p>
                      <p className="mt-3 text-sm text-[#b4fb51] line-clamp-3">
                        {post.body}
                      </p>
                    </div>
                    <a
                      href={post.url || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-block text-indigo-500 hover:text-indigo-700 font-medium text-sm transition duration-150"
                    >
                      Read More &rarr;
                    </a>
                  </div>
                </div>
              </Motion.article>
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500">
              No posts available.
            </p>
          )}
        </Motion.div>
      </Motion.section>
    </div>
  );
}

export default Portafolio;
