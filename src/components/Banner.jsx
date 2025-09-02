import { bannerData } from "../data/data";

const { heading_1, heading_2, description, image, buttonName } = bannerData;

export default function Banner() {
  return (
    <>
      <div
        className="flex flex-col justify-end w-full h-70 sm:h-100 lg:h-120 rounded-xl bg-cover mt-20 "
        style={{ backgroundImage: `url(${image})` }}
      >
        <div className="mx-5 sm:mx-10 lg:mx-20 mb-5 md:w-2/3 xl:w-1/2 text-white ">
          <h1 className="text-2xl sm:text-5xl xl:text-6xl my-5 leading-tight">
            {heading_1} <br /> {heading_2}
          </h1>
          <p className="text-xs sm:text-base mb-5 sm:font-semibold">
            {description}
          </p>
          <button className="px-3 sm:px-5 py-1 sm:py-2 cursor-pointer text-xs sm:text-base rounded-full bg-white text-black font-semibold">
            {buttonName}
          </button>
        </div>
      </div>
    </>
  );
}
