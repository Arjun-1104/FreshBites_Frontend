import Card from "./Card";
import { useSelector } from "react-redux";

const CardContainer = () => {
  const { displayFoodItems } = useSelector((state) => state.feature);
  const heading = "Top dishes near you";
  return (
    <div className="my-5 ">
      <h1 className=" md:my-5 font-bold md:text-xl">{heading}</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 overflow-hidden gap-7 p-3 md:p-5">
        {displayFoodItems.map((item, id) => {
          return <Card key={id} item={item} />;
        })}
      </div>
    </div>
  );
};

export default CardContainer;
