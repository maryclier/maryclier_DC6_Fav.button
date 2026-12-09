"use client";

import { useState } from "react";
import Link from "next/link";
import type { Project } from "@/lib/projects";

type Props = {
  projects: Project[];
};

export default function SearchableProjects({ projects }: Props) {
  const [search, setSearch] = useState("");

  const filteredProjects = projects.filter((project) =>
    `${project.name} ${project.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <section>
      <input
        type="text"
        placeholder="Search projects..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        className="w-full rounded-lg border border-gray-300 p-3 text-black outline-none focus:border-blue-500"
      />

      <p className="mt-3 text-sm text-gray-500">
        {filteredProjects.length} project(s) found
      </p>

      {filteredProjects.length > 0 ? (
        <ul className="mt-4 space-y-3">
          {filteredProjects.map((project) => (
            <li
              key={project.slug}
              className="rounded-lg border border-gray-200 p-4"
            >
              <Link
                href={`/projects/${project.slug}`}
                className="font-semibold text-blue-600 hover:underline"
              >
                {project.name}
              </Link>

              <p className="mt-1 text-sm text-gray-600">
                {project.description}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 rounded-lg bg-gray-100 p-4 text-gray-600">
          No projects found. Try another search.
        </p>
      )}
    </section>
  );
}
