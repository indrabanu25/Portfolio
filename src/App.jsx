import "./index.css"; 
import Navbar from "./component/Navbar"
import Banner from "./component/Banner"
import About from "./component/About"
import Skill from "./component/Skill"
import Project from "./component/Project"
import Contact from "./component/Contact";
function App()
{
  return(
    <>
      <Navbar/>
      <Banner/>
      <About/>
      <Skill/>
      <Project/>
      <Contact/>
      
    </>
  )
}
export default App