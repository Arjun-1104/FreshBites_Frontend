import React from "react";
import { assets } from "../assets/frontend_assets/assets";
import { useSelector } from "react-redux";
import { selectCartTotal } from "../app/featuresSlice";

const MyOrders = () => {
  const { cartItem } = useSelector((state) => state.feature);
  const total = useSelector(selectCartTotal);

  const result = cartItem?.reduce((ans, curr) => {
    ans =
      ans +
      `${curr.name} x ${curr.quantity} ${cartItem.length > 1 ? "," : ""} `;
    return ans;
  }, "");

  return (
    <div className="mt-24">
      <h2 className="font-bold text-xl my-5">My Orders</h2>
      <div className="overflow-x-auto">
        <table className="min-w-[600px] sm:w-full table-auto border-collapse ">
          <tbody className="">
            <tr className="sm:px-5">
              <td className="px-3 py-2">
                <img
                  src={assets.parcel_icon}
                  alt="parcel"
                  className="w-6 h:6 sm:w-8 sm:h-8"
                />
              </td>
              <td className="px-3 py-2 text-xs sm:text-sm font-semibold text-gray-600">
                {result}
              </td>
              <td className="px-3 py-2 text-xs sm:text-sm font-semibold text-gray-600">
                ${total > 0 ? (Number(total) + 5).toFixed(2) : "0.00"}
              </td>
              <td className="whitespace-nowrap px-3 py-2 text-xs sm:text-sm font-semibold text-gray-600">
                <span>Items: {cartItem.length}</span>
              </td>
              <td className="px-3 py-2">
                <div className="flex relative">
                  <span className="absolute top-1/2 -translate-1/2 bg-orange-400 p-1  rounded-full"></span>
                  <p className="text-xs sm:text-sm font-semibold pl-2">
                    Food Processing
                  </p>
                </div>
              </td>
              <td className="px-3 py-2 whitespace-nowrap">
                <button className="py-2 px-7 bg-red-200 text-xs sm:text-sm font-medium">
                  Track Order
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    //     <div className="mt-24">
    //   <h2 className="font-bold text-xl my-5">My Orders</h2>

    //   {/* Scrollable wrapper for small screens */}
    //   <div className="overflow-x-auto">
    //     <table className="w-full min-w-[600px] border border-gray-200 table-auto">
    //       {/* <thead>
    //         <tr className="bg-gray-100">
    //           <th className="px-3 py-2 text-left text-xs sm:text-sm">Item</th>
    //           <th className="px-3 py-2 text-left text-xs sm:text-sm">Name</th>
    //           <th className="px-3 py-2 text-left text-xs sm:text-sm">Total</th>
    //           <th className="px-3 py-2 text-left text-xs sm:text-sm">Quantity</th>
    //           <th className="px-3 py-2 text-left text-xs sm:text-sm">Category</th>
    //           <th className="px-3 py-2 text-left text-xs sm:text-sm">Action</th>
    //         </tr>
    //       </thead> */}
    //       <tbody>
    //         <tr className="border-b border-gray-200">
    //           <td className="px-3 py-2">
    //             <img src={assets.parcel_icon} alt="parcel" className="w-6 h-6 sm:w-8 sm:h-8"/>
    //           </td>
    //           <td className="px-3 py-2 text-xs sm:text-sm font-semibold text-gray-600">{result}</td>
    //           <td className="px-3 py-2 text-xs sm:text-sm font-semibold text-gray-600">
    //             ${total > 0 ? (Number(total) + 5).toFixed(2) : "0.00"}
    //           </td>
    //           <td className="px-3 py-2 text-xs sm:text-sm font-semibold text-gray-600">
    //             Items: {cartItem.length}
    //           </td>
    //           <td className="px-3 py-2 text-xs sm:text-sm font-semibold text-gray-600">
    //             <div className="flex items-center">
    //               <span className="inline-block w-2 h-2 bg-orange-400 rounded-full mr-2"></span>
    //               Food Processing
    //             </div>
    //           </td>
    //           <td className="px-3 py-2">
    //             <button className="sm:py-2 sm:px-7 bg-red-200 text-xs sm:text-sm font-medium rounded">
    //               Track Order
    //             </button>
    //           </td>
    //         </tr>
    //       </tbody>
    //     </table>
    //   </div>
    // </div>
  );
};

export default MyOrders;
