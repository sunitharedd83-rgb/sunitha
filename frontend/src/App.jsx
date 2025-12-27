import {Welcome,Vit} from "./components/Welcome.jsx";
import Prop from "./components/props.jsx";
import Count  from "./components/counter.jsx";
import Fetch from"./components/useeffect.jsx";
function App(){
  return(
    <>
        <Welcome />
        <Vit />
        <Prop />
        <Count />
        <Fetch />
    </>
  )
}
export default App;