import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import Homepage from './pages/homepage';
import ElectricianPage from './pages/electricianpage';
import PlumberPage from './pages/plumberpage';
import CleanerPage from './pages/cleanerpage';
import CarpanterPage from './pages/carpanterpage';
import AcrepairPage from './pages/carepairpage';
import SalonPage from './pages/salonpage';
import Bookingpage from './pages/bookingpage';
import Profilepage from './pages/profilepage';
import Servicepage from './pages/servicepage';
import Authpage from './pages/authpage';

function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Homepage/>}/>
      <Route path='/electrician' element={<ElectricianPage/>}/>
      <Route path='/plumber'element={<PlumberPage/>}/>
      <Route path='/cleaner' element={<CleanerPage/>}/>
      <Route path='/carpanter' element={<CarpanterPage/>}/>
      <Route path='/acrepair' element={<AcrepairPage/>}/>
      <Route path='/salon' element={<SalonPage/>}/>
      <Route path='/booking' element={<Bookingpage/>}/>
      <Route path='/profile' element={<Profilepage/>}/>
      <Route path='/service' element={<Servicepage/>}/>
      <Route path='/auth' element={<Authpage/>}/>
    </Routes>
    </BrowserRouter>
   
    </>
  );
}

export default App;
