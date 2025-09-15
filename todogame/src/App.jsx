import './App.css'
import { BrowserRouter, Route, Routes,Link } from 'react-router-dom'
import Edit from './Components/Edit'
import Update from './Components/Update'
import { useState } from 'react';

function App() {
        const[task,setTask]=useState([]);
  return (
    <>
    <BrowserRouter>
    <nav>
       <div id="start">
        <div id="update">  <Link className="custom-button" to={'/update'}>Update</Link></div>
        
         <div id="edit"> <Link className="custom-button" to={'/edit'}>Edit</Link> </div>
       </div>
    </nav>
    <Routes>
        <Route path='/update' element={<Update task={task} setTask={setTask}/>}> </Route>
         <Route path='/edit' element={<Edit task={task} setTask={setTask}/>}> </Route>
    </Routes>
    </BrowserRouter>
    </>
  )
}
export default App