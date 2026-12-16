import readMoreSvg from "../assets/svgs/read-more.svg";
import "./styles/components.css";
import { Link } from "react-router-dom";

const Hero = ({ id, readMore, bgUrl, imageUrl }) => {
  return (
    <div
      id={id}
      className="flex min-h-screen w-full flex-grow flex-col items-center justify-center px-2 pt-10"
      style={{ backgroundImage: `url(${bgUrl})`, backgroundSize: "cover" }}
      alt="Banner Image"
    >
      <div className="my-auto">
        {
          //only render if imageUrl is provided
          imageUrl && (
            <img
              src={imageUrl}
              fetchPriority="high"
              alt="simon svg"
              className={`stretchy-image w-[300px] md:w-[400px] lg:w-[500px]`}
            />
          )
        }
      </div>
      <Link to={readMore} className="mt-4">
        <img
          src={readMoreSvg}
          alt="read more svg"
          className="bobbing-image mb-20 w-[70px] md:w-[80px]"
        />
      </Link>
    </div>
  );
};

export default Hero;
