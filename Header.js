import { Link } from "react-router"
export default function Header() {
    return (
        <header className="bg-[#ff5200] ">
            <div className="flex justify-between container px-32 py-8">
                <img className="w-40 h-12" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/static-assets/images/swiggy_logo_white.png" ></img>
                <div className="font-serif text-white text-base font-bold flex gap-15 items-center">
                    <a href="https://www.swiggy.com/corporate/" target="_blank">Swiggy Corporate</a>
                    <a href="https://www.swiggy.com/corporate/" target="_blank"> Partner With Us</a>
                    <a className="border border-white py-3 px-4 rounded-2xl " href="">Get The App</a>
                    <a className="borderṣ border-black bg-black py-3 px-4 rounded-2xl" href="">Sign In</a></div>
            </div>
            <div>
                <div className="pt-15 pb-8 relative">
                    <img className="h-110 w-60 absolute top-0 left-0" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png"></img>

                    <img className="h-110 w-60 absolute top-0 right-0" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png"></img>
               </div>
            <div className="max-w-[70%] container mx-auto flex gap-5">
            <input className="bg-white w-[40%] font-bold text-20px px-5 py-5 border-2 border-amber-100 rounded-2xl"placeholder="Enter your delivery location">
            </input>
            <input className="bg-white w-[55%] px-5 py-5 border-2 border-amber-100 rounded-2xl"placeholder="Search for restaurant, item or more"></input>
            </div>
            </div>
            <div className="max-w-[80%] container mx-auto relative p-4 h-72 ">
                <Link to="/restaurant">
                <img className="absolute top-0 left-5 max-w-[45%]"src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/faa6d07d-e43c-4aa1-90d8-eda6c14e467d_Food2BU.png"></img></Link>
                <a href="https://www.swiggy.com/instamart?entryId=1234&entryName=mainTileEntry4&v=1">
                <img className="absolute top-0 right-5 max-w-[45%]"src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/7a7904a7-e0a9-4466-8226-715999664e83_IM2BU.png"></img></a>
            </div>
        </header>
    )
}