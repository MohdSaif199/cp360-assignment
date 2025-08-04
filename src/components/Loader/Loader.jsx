import "./Loader.css";
import { MoonLoader } from "react-spinners";

const Loader = () => {
  return (
    <div className="loader-container">
      <MoonLoader color="grey" />
    </div>
  );
};

export default Loader;
