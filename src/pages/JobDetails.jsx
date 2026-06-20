import { useParams } from "react-router-dom";
import jobs from "../data/jobs";

function JobDetails() {

  const { id } = useParams();

  const job = jobs.find(
    (item) => item.id === Number(id)
  );

  function applyJob() {

    const appliedJobs =
      JSON.parse(
        localStorage.getItem(
          "appliedJobs"
        )
      ) || [];

    appliedJobs.push(job);

    localStorage.setItem(
      "appliedJobs",
      JSON.stringify(appliedJobs)
    );

    alert(
      "Job Applied Successfully!"
    );
  }


  function saveJob() {

    const savedJobs =
       JSON.parse(
       localStorage.getItem(
        "savedJobs"
       )
    ) || [];

   savedJobs.push(job);

    localStorage.setItem(
      "savedJobs",
     JSON.stringify(savedJobs)
    );
  
    alert(
      "Job Saved!"
    );
  }

  return (
    <div>

      <h1>{job.title}</h1>

      <button onClick={applyJob}>
        Apply Now
      </button>

      <button onClick={saveJob}>
        Save JOb
      </button>

    </div>
  );
}

export default JobDetails;