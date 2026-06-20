import { useEffect, useState }
from "react";

function AppliedJobs() {

  const [jobs, setJobs] =
    useState([]);

  useEffect(() => {

    const data =
      JSON.parse(
        localStorage.getItem(
          "appliedJobs"
        )
      ) || [];

    setJobs(data);

  }, []);

  return (

    <div>

      <h1>
        Applied Jobs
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

export default AppliedJobs;