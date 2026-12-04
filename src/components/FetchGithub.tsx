import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import { motion as Motion } from "motion/react";
import type { GitHubRepository } from "../types/github";
import {
  cardAnimation,
  cardHover,
  cardsContainer,
} from "../effects/effectsTS";

const GITHUB_REPOSITORIES_URL =
  "https://api.github.com/users/josepedrolorenzini/repos?sort=updated&per_page=8";

  // fetch github repositories

  const fetchData  = async (): Promise<GitHubRepository[]> =>  {
    const response = await fetch(GITHUB_REPOSITORIES_URL);
     if (!response.ok) {
    throw new Error(`GitHub request failed: ${response.status}`);
  }
    const data = await response.json();
    // setGithubData(data)
    // console.log(data);
    return data;
};

 // fetch github repositories

const FetchGithub = () => {
  const [gitHubData, setGithubData] = useState<GitHubRepository[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);



  useEffect(() => {
    fetchData()
      .then((data) => {
        setGithubData(data);
        console.log(data);
      })
      .catch((error) => {
        console.error(error);
        setError(error);
      })
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) {
    return <p className="text-center text-gray-300">Loading...</p>;
  }

  if (error) {
    return <p className="text-center text-red-400">Error: {error.message}</p>;
  }
  return (
    <Motion.section
      className="mx-auto max-w-6xl px-0.5 py-5 text-gray-200"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2
        className="mb-8 text-center text-3xl font-bold tracking-tight text-[#b4fb51]"
      >
        Recent GitHub Repositories
      </h2>

      <Motion.div
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        variants={cardsContainer}
        initial="hidden"
        animate="visible"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        {gitHubData.map((repository) => (
          <Motion.article
            key={repository.id}
            variants={cardAnimation}
            whileHover={cardHover}
            className="group flex h-full flex-col overflow-hidden rounded-xs border border-white/10 bg-white/5 backdrop-blur-lg shadow-xl transition hover:-translate-y-1 hover:shadow-lg"
          >
            {/* Header de la card */}
            <div className="flex items-center gap-3 border-b border-white/10 p-4">
              <img
                src={repository.owner?.avatar_url}
                alt={repository.owner?.login}
                className="h-10 w-10 rounded-full border border-white/10"
              />

              <div className="min-w-0">
                <p className="text-xs text-gray-400">
                  {repository.owner?.login}
                </p>

                <h3 className="truncate text-base font-semibold text-gray-100">
                  {repository.name}
                </h3>
              </div>
            </div>

            {/* Contenido */}
            <div className="flex flex-1 flex-col p-5">
              <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-gray-300">
                {repository.description || "Gihub repository josepedrolorenzini"}
              </p>

              <div className="mt-auto flex items-center justify-between gap-2">
                <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-[#b4fb51]">
                  {repository.language || "JS/TS"}
                </span>

                <span className="flex items-center gap-1 text-sm text-gray-400">
                  ⭐ {repository.stargazers_count}
                </span>
              </div>
            </div>

            {/* Footer / acción */}
            <a
              href={repository.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="border-t border-white/10 px-5 py-3 text-center text-sm font-semibold transition group-hover:bg-white/5"
              style={{ color: "#b4fb51" }}
            >
              Ver en GitHub
            </a>
          </Motion.article>
        ))}
      </Motion.div>
    </Motion.section>
  );
};

export default FetchGithub;
