import { Link } from "react-router-dom";
import simonSvg from "../assets/svgs/simon.svg";

const NotFoundPage = () => (
  <div className="flex min-h-screen w-full flex-col items-center justify-center p-8 text-center">
    <img src={simonSvg} alt="simon svg" className="w-[300px] md:w-[400px] lg:w-[500px]" />
    <h1 className="mb-4 mt-4 font-syncopate text-4xl font-bold uppercase">404 - Page Not Found</h1>
    <p className="text-gray-600 mb-2 font-manrope">
      Uh oh ... The page you're looking for doesn't exist.
    </p>
    <p className="text-gray-500 mb-6 font-manrope italic">maybe try again?</p>
    <Link to="/" className="font-syncopate underline hover:font-bold">
      Go back home
    </Link>
  </div>
);

export default NotFoundPage;
