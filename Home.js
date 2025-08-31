import Header from "./Header";
import FoodOption from "./FoodOption";
import Groceries from "./groceries";
import Placetoorder from "./Placetoorder";
import Placegrocery from "./Placegrocery";
import Footer from "./Footer";
export default function Home(){ 
    return(
      <>
     <Header></Header>
     <FoodOption></FoodOption>
     <Groceries></Groceries>
     <Placetoorder></Placetoorder>
     <Placegrocery></Placegrocery>
     <Footer></Footer>
     </>)
     }