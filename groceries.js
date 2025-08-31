import { GrocerGridCard } from "../Utility/grocery"
import Grocerycard from "./GroceryCard" // make sure path is correct

export default function Groceries() {
  return (
    <>
    <div className="w-[80%] container mx-auto mt-20">
      <h1 className="text-2xl font-bold ">Shop groceries on Instamart</h1>

      <div className=" container mx-auto flex flex-nowrap overflow-x-auto mt-5 gap-3">
        {GrocerGridCard.map((item) => (
          <Grocerycard key={item.id} util={item} />
        ))}
      </div>
    </div>
    <img className="py-5"src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/m/seo/App_download_banner.png"></img>
    </>
  )
}
