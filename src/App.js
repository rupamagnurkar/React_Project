import logo from './logo.svg';
import './App.css';
import Navbar from './Project/Navbar';
import { Route, Routes } from 'react-router-dom';
import History from './Project/History';
import Register from './Project/Register';
import IPLTable from './Project/IPLTable';
import Teams from './Project/IPLTable';





function App() {
  return (
    <>
    <Navbar/>
    <Routes>
    <Route path='' element={<History/>}></Route>
    <Route path='Register' element={<Register/>}></Route>
    <Route path='Teams' element={<Teams/>}></Route>
    </Routes>
    </>
  );
}

export default App;
