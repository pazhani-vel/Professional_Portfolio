import loader from "../assets/loader.svg";

export default function Loader() {
  return (
    <div className="fixed inset-2 z-[9999] bg-[#0F172A] flex items-center justify-center p-10">
      <div className="w-full max-w-4xl flex justify-center">
        <img
          src={loader}
          alt="Loading Portfolio"
          className="w-full max-w-xl h-auto"
        />
      </div>
    </div>
  );
}