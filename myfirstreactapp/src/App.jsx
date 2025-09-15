import { BrowserRouter,Routes, Route, Link } from 'react-router-dom';
import Home from './Components/Home'
import Conditional from './Components/Conditional';
import Stcomp from './Components/Stcomp';
import Procomp from './Components/Procomp';
import LocalStorageDemo from './Components/LocalStorageDemo';
import Twowaybind from './Components/Twowaybind';
import Apiinteg from './Components/Apiinteg';

function App(){
  
  return(
    <div>
      <BrowserRouter>
        <nav>
          <Link to={"/home"}>Home || </Link>
          <Link to={"/conditional"} >Conditional || </Link>
          <Link to={"/state"}>UseState || </Link>
          <Link to={"/props"}>Props || </Link>
          <Link to={"/local"}>Local || </Link>
          <Link to={"/2way"}>Binding || </Link>
          <Link to={"/axiosapi"}>Axios Api</Link>
        </nav>

        <Routes>
          <Route path='/home' element={<Home />} />
          <Route path='/conditional' element={<Conditional isLoggedin={true} />} />
          <Route path='/state' element={<Stcomp />} />
          <Route path='/props' element={<Procomp name={"Abc"} messa={"Desc"} />} />
          <Route path='/local' element={<LocalStorageDemo />} />
          <Route path='/2way' element={<Twowaybind />} />
          <Route path='/axiosapi' element={<Apiinteg />} />
        </Routes>
      </BrowserRouter>

    </div>
    
  )
}

export default App;