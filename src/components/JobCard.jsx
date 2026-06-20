import { Link  } from "react-router-dom";
function JobCard({ job }) {

  return (

    <div
      style={{
        border: "1px solid black",
        margin: "10px",
        padding: "10px"
      }}
    >

      <h2>{job.title}</h2>

      <h3>{job.company}</h3>

      <p> Location : {job.location}</p>
      <p>Salary :  {job.salary}</p>

      <button>
        Apply Now
      </button>

      <br /><br />

      <Link to={`/job/${job.id}`}>
        <button>
          View Details
        </button>
      </Link>

    </div>

  );
}

export default JobCard;