import { useEffect, useState }
from "react";

function FavoriteJobs() {

  const [jobs, setJobs] =
    useState([]);

  useEffect(() => {

    const data =
      JSON.parse(
        localStorage.getItem(
          "savedJobs"
        )
      ) || [];

    setJobs(data);

  }, []);

  return (

    <div>

      <h1>
        Favorite Jobs
      </h1>

      {
        jobs.map((job) => (

          <div key={job.id}>

            <h2>
              {job.title}
            </h2>

            <p>
              {job.company}
            </p>

          </div>

        ))
      }

    </div>

  );
}

export default FavoriteJobs;