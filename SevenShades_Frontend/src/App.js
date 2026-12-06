import {BrowserRouter,HashRouter,Routes,Route,Navigate} from 'react-router-dom'
import { isDemo } from './services/FetchDjangoApiService'
 
import AdminLOgin from './administrator/screens/AdminLogin';
import AdminDashboard from './administrator/screens/AdminDashboard';
import Home from './userinterface/screens/Home';
import ProductsHome from './userinterface/screens/ProductsHome'
import ProductDetailDisplay from './userinterface/screens/ProductDetailDisplay'
import MyBagDisplay from './userinterface/screens/MyBagDisplay'
import SignInDisplay from './userinterface/screens/SignInDisplay';
import JoinInDisplay from './userinterface/screens/JoinInDisplay'
import DisplayCheckOut from './userinterface/screens/DisplayCheckOut'
// GitHub Pages can't serve deep links, so the demo build uses #/ URLs
const Router=isDemo?HashRouter:BrowserRouter

function DemoNotice() {
  return (
    <div style={{background:'#fff8e1',color:'#5d4037',fontSize:13,padding:'6px 12px',textAlign:'center',borderBottom:'1px solid #ffe082'}}>
      Live demo: customer login <b>9876543210 / demo123</b> &middot; admin login (read-only) <b>admin@sevenshades.com / admin123</b> at <a href="#/adminlogin">#/adminlogin</a> &middot; payments use Razorpay test mode
    </div>
  )
}

function App() {
  return (
    <div>
      {isDemo?<DemoNotice/>:null}
      <Router>
      <Routes>
      <Route  element={<Navigate to="/home" replace />} path={"/"} />
      <Route  element={<Home />} path={"/home"} /> 
      <Route  element={<ProductsHome />} path={"/productshome"} /> 
      <Route  element={<ProductDetailDisplay />} path={"/productdetaildisplay"} /> 
        <Route  element={<AdminLOgin />} path={"/adminlogin"} />
        <Route  element={<AdminDashboard />} path={"/admindashboard/*"} />
        <Route  element={<MyBagDisplay />} path={"/mybagdisplay"} />
        
        <Route  element={<SignInDisplay />} path={"/signindisplay"} /> 
      <Route  element={<JoinInDisplay />} path={"/joinindisplay"} /> 
      <Route  element={<DisplayCheckOut />} path={"/displaycheckout"} />
        
        
        
      <Route  element={<Navigate to="/home" replace />} path={"*"} />
      </Routes>
      </Router>
     
      
    </div>
  );
}

export default App;
