import "./styles/card.css";

const Card = ({ imageUrl, readMoreUrl, imageAlt, cardTitle, cardSubtitle, cardText, techUsed }) => {
  const image = (
    <img
      src={imageUrl}
      alt={imageAlt}
      draggable={false}
      className="card-img-top border-1 rounded-1 block border-midnight"
    />
  );

  return (
    <div className="card custom-card h-[500px] w-[300px] bg-dawn p-2 text-left text-midnight drop-shadow-lg">
      <p className="card-title font-syncopate text-sm font-bold uppercase">{cardTitle}</p>
      <p className="card-subtitle text-muted mb-2 font-syncopate text-sm uppercase">
        {cardSubtitle}
      </p>

      {readMoreUrl ? (
        <a
          href={readMoreUrl}
          className="image-link mb-3"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${cardTitle} (opens in a new tab)`}
        >
          {image}
          <span className="image-link-badge font-syncopate text-xs uppercase" aria-hidden="true">
            View &#8599;&#xFE0E;
          </span>
        </a>
      ) : (
        <div className="mb-3">{image}</div>
      )}

      <div>
        <p className="card-text font-manrope text-sm">{cardText}</p>
      </div>
      <div className="languages-used mt-2 flex flex-wrap items-center gap-2 font-manrope">
        {techUsed &&
          techUsed.map((tech) => (
            <div
              key={tech}
              className={`${tech} border-1 rounded-full border-midnight bg-asian-pear px-2 py-1 text-sm`}
            >
              {tech}
            </div>
          ))}
      </div>
    </div>
  );
};

export default Card;
