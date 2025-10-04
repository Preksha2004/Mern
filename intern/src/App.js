import './App.css';
import New from './components/New';/*<New/>*/
import Navbar from './components/Navbar/Navbar';
import {BrowserRouter as Router,Route,Routes} from 'react-router-dom'
import Home from './components/Navbar/pages/Home'
import About from './components/Navbar/pages/About'
import Services from './components/Navbar/pages/Services'
import Contact from './components/Navbar/pages/Contact'
import Login from './components/Navbar/pages/Login'
import Signup from './components/Navbar/pages/Signup'
import Card from './components/Navbar/pages/Card';
import Carousel from './components/Navbar/pages/Carousel';
import Form from './components/Navbar/pages/Form';
import Products from './components/Navbar/pages/Products';
import AdminLogin from './components/Navbar/pages/Adminlogin';
import Productview from './components/Navbar/pages/Productview';

function App() {
  return (
   
    <Router>
 <Navbar/>
    <div className="App">
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/service' element={<Services/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/cards' element={<Card/>}/>
        <Route path='/carousel' element={<Carousel/>}/>
        <Route path='/form' element={<Form/>}/>
        <Route path='/add' element={<Products/>}/>
        <Route path='/adminlogin' element={<AdminLogin/>}/>
        <Route path="/products/:id" element={<Productview />} />
    </Routes>
    </div>
    </Router>
  );
}

export default App;
