import { imageGridCards } from "../Utility/util"

import Foodcard from "./FoodCard"
export default function FoodOption(){
    return(
        <>
        <div className="w-[80%] container mx-auto flex flex-wrap items-center">
            {
                imageGridCards.map((util)=><Foodcard key={util.id} util={util}></Foodcard>)
            }
            </div>
        </>
    )
}
