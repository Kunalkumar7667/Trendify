import React, {useContext, useState } from "react";
import { assets } from "../assets/assets";
import { NavLink, Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext.jsx";


const Navbar = () => {

  const [visible, setVisible] = useState(false);
  
  const {setShowSearch, getCartCount, navigate, token, setToken, setCartItems} = useContext(ShopContext);

  const logOut = () => {
    navigate('/login')
    localStorage.removeItem('token')
    setToken('')
    setCartItems({})
  }

  return (
    <div className="flex items-center justify-between py-5 font-medium">
      <Link to='/'><img src={assets.logo} className="w-36" alt="" /></Link>

      <div className="flex items-center gap-6">
        <img onClick={() => setShowSearch(true)} src={assets.search_icon} className="w-5 cursor-pointer" alt="" />

        <div className="group relative">
          
           <img 
           onClick={()=> token ? null : navigate('/login')}
            src={assets.profile_icon}
            className="w-5 cursor-pointer"
            alt=""
          />

          {/* dropdown Menu */}
        
          { token && 
             <div className="group-hover:block hidden absolute dropdown-menu right-0 pt-4">
            <div className="flex flex-col gap-2 w-36 py-3 px-5 bg-aliceblue text-gray-500 border rounded">
              <p onClick={()=> navigate('/orders')} className="cursor-pointer hover:text-black">Orders</p>
              <p onClick={logOut} className="cursor-pointer hover:text-black">Logout</p>
            </div>
          </div>
          }
        </div>
      </div>

      <ul className="hidden sm:flex gap-5 text-sm text-sm text-gray-700">
        <NavLink to="/" className="flex flex-col items-center gap-1">
          <p>Home</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
        </NavLink>
        <NavLink to="/collection" className="flex flex-col items-center gap-1">
          <p>Collection</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
        </NavLink>
        <NavLink to="/about" className="flex flex-col items-center gap-1">
          <p>About</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
        </NavLink>
        <NavLink to="/contact" className="flex flex-col items-center gap-1">
          <p>Contact</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
        </NavLink>
      </ul>

      <Link to="/cart" className="relative">
        <img src={assets.cart_icon} alt="" className="w-8 min-w-5" />
        <p className="absolute ml-3 m-0.5 buttom-[-5px] top-[10px] w-4 text-center leading-4 bg-transparent text-black aspect-square rounded-full text-[13px]">
          {getCartCount()}
        </p>
      </Link>

      <img
        onClick={() => setVisible(true)}
        src={assets.menu_icon}
        className="w-5 cursor-pointer sm:hidden"
        alt=""
      />

      <div
        className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? "w-full" : "W-0"
          }`}
      >
        <div className="flex flex-col text-gray-600">
          <div>
            <div
              className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? "w-full" : "W-0"
                }`}
            >
              <div className="flex flex-col text-gray-600">
                <div
                  onClick={() => setVisible(false)}
                  className="flex item-center gap-1 p-2 "
                >
                  <img
                    className="h-4 m-1 rotate-180"
                    src={assets.dropdown_icon}
                    alt=""
                  />
                  <p className="">Back</p>
                </div>
                <NavLink onClick={()=>setVisible(false)} className='py-2 pl-6 border' to='/' >Home</NavLink>
                <NavLink onClick={()=>setVisible(false)} className='py-2 pl-6 border'  to='/collection' >Collection</NavLink>
                <NavLink onClick={()=>setVisible(false)} className='py-2 pl-6 border'  to='/about' >About</NavLink>
                <NavLink onClick={()=>setVisible(false)} className='py-2 pl-6 border'  to='/contact' >Contact</NavLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
