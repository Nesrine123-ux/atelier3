import Details from "./Details";

function Card(props) {
  const { wonder } = props;
  const informations = {
    build_year: wonder.build_year,
    time_period: wonder.time_period,
    location: wonder.location,
  };

  const handleWikipediaClick = (id) => {
    if (wonder.id === id) {
      const wikipediaUrl = `https://fr.wikipedia.org/wiki/${encodeURIComponent(wonder.name)}`;
      window.open(wikipediaUrl, "_blank");
    }
  };

  return (
    <div className="col">
      <div className="card h-100" style={{ width: "18rem" }}>
        <img
          src={wonder.image}
          className="card-img-top"
          alt={`Image of ${wonder.name}`}
          height={200}
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{wonder.name}</h5>
          <p className="card-text">{wonder.desc}</p>

          <Details informations={informations} />

          <ul className="list-group mt-auto">
            <li className="list-group-item">
              <button
                className="btn btn-primary w-100"
                onClick={() => handleWikipediaClick(wonder.id)}
              >
                Wikipédia
              </button>
            </li>
            <li className="list-group-item">
              <a
                href={wonder.google_map}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-success w-100"
              >
                Google Maps
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Card;