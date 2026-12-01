import { PuffLoader } from "react-spinners";
function Loader() {
  return (
    <div className="flex items-center justify-center w-full min-h-[80vh]">
      <PuffLoader color="#0075f6" />
    </div>
  );
}

export default Loader;
