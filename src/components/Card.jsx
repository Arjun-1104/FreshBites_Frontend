import { FaStar } from "react-icons/fa6";
import { FaRegStar } from "react-icons/fa6";
import { useDispatch, useSelector } from "react-redux";
import { handleDecrease, handleIncrease } from "../app/featuresSlice";
import { assets } from "../assets/frontend_assets/assets/";

const Card = ({ item }) => {
  const { id, name, image, rating, description, price } = item;
  const dispatch = useDispatch();
  const quantity = useSelector(
    (state) =>
      state.feature.cartItem.find((item) => item.id === id)?.quantity || 0
  );
  return (
    <div className="rounded-xl shadow-md transition hover:shadow-lg duration-300 w-full h-fit hover:scale-95">
      <div className="h-1/2 sm:h-2/3 relative">
        <img
          src={image}
          alt={item.name}
          className="rounded-t-xl w-full h-full object-cover"
        />
        <div className="">
          {quantity === 0 ? (
            <img
              onClick={() => dispatch(handleIncrease(item))}
              src={assets.add_icon_white}
              alt=""
              className="absolute bottom-3 right-3 rounded-full hover:border-2 hover:border-orange-500 w-10 h-10 md:w-12 md:h-12"
            />
          ) : (
            <div className="flex items-center justify-between absolute bottom-3 right-3 bg-white rounded-full px-1.5 py-1.5 gap-2">
              <img
                onClick={() => dispatch(handleDecrease(id))}
                src={assets.remove_icon_red}
                alt=""
                className="w-6 h-6 md:w-8 md:h-8"
              />
              <p className="text-sm md:text-base">{quantity}</p>
              <img
                onClick={() => dispatch(handleIncrease(item))}
                src={assets.add_icon_green}
                alt=""
                className="w-6 h-6 md:w-8 md:h-8"
              />
            </div>
          )}
        </div>
      </div>

      <div className="h-1/3 px-3 py-3 flex flex-col gap-y-1 relative ">
        <div className="flex items-center justify-between">
          <h2 className="text-base md:text-lg font-semibold truncate">
            {name}
          </h2>
          <span className="flex gap-0">
            {Array.from({ length: 5 }, (_, i) =>
              i < rating ? (
                <FaStar key={i} className="text-yellow-400" />
              ) : (
                <FaRegStar key={i} />
              )
            )}
          </span>
        </div>

        <p className="text-xs md:text-base font-semibold text-gray-600 line-clamp-2 leading-tight ">
          {description}
        </p>

        <p className=" bottom-2 text-orange-500 font-bold text-base md:text-xl">
          {price}
        </p>
      </div>
    </div>
  );
};

export default Card;
