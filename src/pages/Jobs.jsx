import { useState } from "react";
import jobsData from "../data/jobs";
import JobCard from "../components/JobCard";
import SearchBar from "../components/SearchBar";

function Jobs() {

  const [search, setSearch] =
    useState("");

  const filteredJobs =
    jobsData.filter((job) => {

      return (

        job.title
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )

        ||

        job.company
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )

        ||

        job.location
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )

      );

    });

  return (

    <div>

      <h1>
        Available Jobs
      </h1>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      {
        filteredJobs.map(
          (job) => (
            <JobCard
              key={job.id}
              job={job}
            />
          )
        )
      }

    </div>

  );
}

export default Jobs;