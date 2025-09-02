import { menuItems } from "../data/menuItems";
import { useDispatch, useSelector } from "react-redux";
import { filterItems } from "../app/featuresSlice";
import { menuData } from "../data/data";

const { heading, description } = menuData;

const Menu = () => {
  const { activeCategory } = useSelector((state) => state.feature);
  const dispatch = useDispatch();

  return (
    <div id="menu" className="scroll-mt-20">
      <div className="w-full lg:w-1/2 my-5">
        <h1
          className="text-lg  md:text-3xl font-semibold my-1 sm:my-2"
          id="menu"
        >
          {heading}
        </h1>
        <p className="text-xs md:text-base text-gray-400 font-semibold">
          {description}
        </p>
      </div>

      <div className="flex items-center justify-between overflow-x-auto scrollbar-hide p-2">
        {menuItems.map(({ id, name, image }) => {
          const isActive = activeCategory === name;
          return (
            <figure
              key={id}
              className=" cursor-pointer flex-shrink-0 space-x-4 "
              onClick={() => dispatch(filterItems(name))}
            >
              <img
                src={image}
                alt={name}
                className={`w-16 h-16 md:w-24 md:h-24 rounded-full ${
                  isActive
                    ? " outline-3 outline-offset-1 p-0.5 outline-orange-500"
                    : ""
                }`}
              />
              <figcaption className="text-xs md:text-base text-center  text-gray-400 font-semibold my-2">
                {name}
              </figcaption>
            </figure>
          );
        })}
      </div>

      <hr className="h-1 bg-gradient-to-r from-orange-400 via-yellow-400 to-orange-400 border-0 rounded-full my-5 sm:my-10" />
    </div>
  );
};

export default Menu;
