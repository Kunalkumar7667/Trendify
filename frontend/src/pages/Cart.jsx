import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { Zoom } from "react-toastify";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import CartTotal from "../components/CartTotal";

const Cart = () => {
  const { products, currency, cartItems , updateQuantity, navigate} = useContext(ShopContext);

  const [cartData, setCartData] = useState([]);

  useEffect(() => {

    if(products.length > 0){

      const tempData = [];
    for (const items in cartItems) {
      for (const item in cartItems[items]) {
        if (cartItems[items][item] > 0) {
          tempData.push({
            _id: items,
            size: item,
            quantity: cartItems[items][item],
          });
        }
      }
    }
    setCartData(tempData);

    }

  }, [cartItems,products]);

  return (
    <div className="border-t border-gray-400 pt-14">
      <div className="text-2xl mb-3">
        <Title text1={"Your"} text2={"Cart"} />
      </div>

      <div>
        {cartData.map((item, index) => {
          const productData = products.find(
            (product) => product._id === item._id
          );
          return (
            <div
              key={index}
              className="py-4 border-t border-gray-300 border-b text-gray-700 grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] item-center gap-2"
            >
              <div className="flex items-start gap-6">
                <img
                  className="w-16 sm:w-20"
                  src={productData.image[0]}
                  alt=""
                />
                <div>
              </div>
              <div>
                <p className="text-xs sm:text-lg font-medium">
                  {productData.name}
                </p>
                <div className="flex items-center gap-5 mt-2">
                  <p>
                    {currency}
                    {productData.price}
                  </p>
                  <p className="px-2 sm:px-3 sm:py-1 border bg-slate-50">
                    {item.size}
                  </p>
                </div>
              </div>
              </div>
              
                <input
                onClick={(e) => e.target.value === '' || e.target.value === '0' ? null : updateQuantity(item._id,item.size,Number(e.target.value))}
                  type="number"
                  className="border border-gray-400 rounded max-w-10 sm:max-w-20 px-1 sm:px-2 py-1 h-10"
                  min={1}
                  defaultValue={item.quantity}
                />
                
            
              <img onClick={()=> updateQuantity(item._id,item.size,0)} src={assets.bin_icon} className=" w-4 mr-4 mt-2 sm:w-5 cursor-pointer" alt="" />
            </div>
          );
        })
      }

      <div className="flex justify-end my-20">
            <div className="w-full sm:w-[450px]">
                  <CartTotal/>
                  <div className="w-full text-end">
                        <button onClick={()=>navigate('/place-order')} className="bg-black text-white text-sm my-8 px-8 py-3 rounded hover:bg-transparent  hover:text-black border hover:border-gray-500 transition-all duration-500">Proceed To Checkout</button>
                  </div>
            </div>
      </div>
      </div>
    </div>
  );
};

export default Cart;
