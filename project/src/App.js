import logo from './logo.svg';
import './App.css';
import LayoutDefault from './layout/layoutDefault';
import { Route, Routes } from 'react-router-dom';
import Login from './page/login/login';
import Logout from './page/logout/logout';
import Register from './page/register/register';
import Home from './page/home/home';

function App() {
  return (
   <>
        <Routes>
          <Route path='/' element={<LayoutDefault/>}>
            <Route path='home' element={<Home/>}/>
            <Route path='login' element={<Login/>}/>
            <Route path='logout' element={<Logout/>}/>
            <Route path='register' element={<Register/>}/>
          </Route>
        </Routes>
   </>
  );
}

export default App;
