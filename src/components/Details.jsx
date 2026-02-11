import { useState } from "react";

function Details(props) {
  const { build_year, time_period, location } = props.informations;
  const [showDetails, setShowDetails] = useState(false);

  return (
    <>
      <button
        className="btn btn-outline-primary mb-2"
        onClick={() => setShowDetails(!showDetails)}
      >
        {showDetails ? "Hide details" : "Show details"}
      </button>

      {showDetails && (
        <ul className="list-group mb-2">
          <li className="list-group-item">
            <strong>Build year:</strong> {build_year}
          </li>
          <li className="list-group-item">
            <strong>Time period:</strong> {time_period}
          </li>
          <li className="list-group-item">
            <strong>Location:</strong> {location}
          </li>
        </ul>
      )}
    </>
  );
}

export default Details;