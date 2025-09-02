import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { aboutUsData } from "../data/data";

const { banner_food, heading, description, main } = aboutUsData;
const {
  food_50k,
  mainHeading,
  peragraph1,
  peragraph2,
  buttonName,
  FaArrowRight,
  GoPlay,
  watchLink,
} = main;

const About = () => {
  return (
    <div className="mt-24">
      <div
        className="flex flex-col justify-center items-center w-full h-80 mb-10 rounded-xl bg-cover"
        style={{ backgroundImage: `url(${banner_food})` }}
      >
        <div className="mx-2 sm:mx-6 md:w-1/2 text-white text-center">
          <h1 className="text-2xl sm:text-5xl my-2 md:my-5 leading-tight font-semibold">
            {heading}
          </h1>
          <p className="text-sm sm:text-base mb-5 font-semibold">
            {description}
          </p>
        </div>
      </div>

      <div className=" w-full md:flex items-center">
        <div className="md:w-1/2 flex justify-center">
          <img src={food_50k} alt="image" className=" w-120" />
        </div>

        <div className="md:w-1/2 flex flex-col space-y-5 lg:space-y-10 px-4">
          <h1 className="text-4xl font-semibold">{mainHeading} </h1>

          <p className="text-sm font-semibold text-gray-400">{peragraph1}</p>
          <p className="text-sm font-semibold text-gray-400">{peragraph2}</p>

          <div className=" flex items-center gap-4">
            <button className="flex border items-center px-4 py-2 rounded-lg bg-orange-500 text-white text-xs gap-1 ">
              <span>{buttonName}</span> <FaArrowRight />
            </button>
            <div className="flex gap-2 items-center">
              <GoPlay className="text-orange-500" size={25} />
              <Link to="">
                <span className="text-sm font-semibold border-b-2">
                  {watchLink}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* <div className='border'>
              <h1>What the people Thinks About Us</h1>
              <Swiper >
                <SwiperSlide> */}
      {/* <div className='border'>
                    <div>
                      <div className=''> 
                        <img src={banner_food} alt="" />
                        <div>
                          <h2>mohan Yadav</h2>
                          <p>10:00 PM</p>
                        </div>
                      </div>
                    </div> */}
      {/* <img src={banner_food} alt="" />
                  <img src={banner_food} alt="" />
                  <img src={banner_food} alt="" /> */}
      {/* </div> */}
      {/* </SwiperSlide>

              </Swiper> */}

      {/* </div> */}
    </div>
  );
};

export default About;
