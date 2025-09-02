import { useDispatch, useSelector } from "react-redux";
import {
  CartRemoveItem,
  handleDecrease,
  handleIncrease,
} from "../app/featuresSlice";
import { Link } from "react-router-dom";
import { selectCartTotal } from "../app/featuresSlice";
import { cartData } from "../data/data";

const { emptyCart, cartTableHeading, cartTotal, promoCode } = cartData;
const Cart = () => {
  const { cartItem } = useSelector((state) => state.feature);
  const dispatch = useDispatch();
  const total = useSelector(selectCartTotal);

  return (
    <div className="mt-20 sm:mt-24">
      {cartItem?.length === 0 ? (
        <div className="text-center p-6">
          <h2 className="text-xl font-semibold mb-2">{emptyCart.heading}</h2>
          <p className="text-gray-600 mb-4">{emptyCart.description}</p>
          <Link to="/">
            <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg">
              {emptyCart.buttonName}
            </button>
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full table-fixed border-gray-300 border-collapse text-left">
            <thead>
              <tr className="text-center text-gray-400 text-xs sm:text-sm md:text-base border-b-2 border-gray-300">
                {cartTableHeading.map((heading) => {
                  return <th className="p-2">{heading}</th>;
                })}
              </tr>
            </thead>

            <tbody>
              {cartItem?.map((item) => {
                return (
                  <tr
                    key={item.id}
                    className="text-center font-semibold text-xs sm:text-sm md:text-base border-b-2 border-gray-300"
                  >
                    <td className="p-2">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-8 h-8 rounded-sm  mx-auto"
                      />
                    </td>
                    <td className="p-2 truncate">{item.name}</td>
                    <td className="p-2">{item.price}</td>
                    <td className="p-2">
                      <div className="flex items-center justify-between">
                        <button
                          onClick={() => dispatch(handleDecrease(item.id))}
                          className="px-1 sm:px-2 sm:py-1 bg-red-500 text-white rounded flex items-center justify-center"
                        >
                          -
                        </button>

                        {item.quantity}

                        <button
                          onClick={() => dispatch(handleIncrease(item))}
                          className="px-1 sm:px-2 sm:py-1 bg-green-500 text-white rounded flex items-center justify-center"
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td className="p-2">
                      $
                      {(
                        parseFloat(item.price.slice(1)) * item.quantity
                      ).toFixed(2)}
                    </td>
                    <td className="p-2">
                      <button
                        className="px-3 py-1 text-lg md:text-2xl"
                        onClick={() => dispatch(CartRemoveItem(item.id))} // Optionally make a removeAll action
                      >
                        &times;
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <div className="sm:flex sm:flex-col md:flex-row sm:items-center sm:justify-between">
        <div className="sm:w-100 md:w-70 lg:w-100 mt-10 lg:mt-20">
          <h2 className="text-base sm:text-xl font-bold mb-2 sm:mb-4">
            {cartTotal.heading}
          </h2>
          <table className="w-full">
            <thead className="text-xs md:text-base text-gray-500">
              <tr className="border-b-2 border-gray-300">
                <th className="text-start pb-2">{cartTotal.subTotal}</th>
                <th className="text-end pb-2">${total}</th>
              </tr>
              <tr className="border-b-2 border-gray-300">
                <th className="text-start pb-2">{cartTotal.deliveryFee}</th>
                <th className="text-end pb-2">${total > 0 ? 5 : 0}</th>
              </tr>
            </thead>

            <tbody>
              <tr className="text-xs md:text-base font-bold text-gray-600">
                <td className="text-start">{cartTotal.total}</td>
                <td className="text-end">
                  ${total > 0 ? (Number(total) + 5).toFixed(2) : "0.00"}
                </td>
              </tr>
            </tbody>
          </table>
          <Link to="/order">
            <button className="bg-orange-600 text-white text-xs sm:text-sm font-semibold py-2 px-5 rounded-sm sm:tracking-wider my-4 cursor-pointer">
              {cartTotal.buttonName}
            </button>
          </Link>
        </div>

        <div className="mt-5 md:mt-0">
          <p className="text-sm font-semibold text-gray-500 mb-2">
            {promoCode.heading}
          </p>
          <div className="flex gap-1">
            <input
              className="w-full sm:w-70 md:w-50 lg:w-70 text-sm outline-none py-2 px-2 bg-gray-100 "
              type="text"
              placeholder="Promo code"
            />
            <button className="bg-black text-white text-xs py-2 px-10 rounded-sm font-semibold cursor-pointer">
              {promoCode.buttonName}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
