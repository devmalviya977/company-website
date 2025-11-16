import React from "react";

const HoverCart = () => {
  return (
    <div className="flex justify-center items-center ">
      <div className="group relative w-64 h-80 bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-300">
        {/* Front Content */}
        <div className="absolute inset-0 flex flex-col items-center py-12 bg-white text-black group-hover:-translate-y-full transition-transform duration-500 justify-between ease-in-out">
          <h2 className="text-2xl font-bold mb-2">Your Cart</h2>
          <img
            src="https://via.placeholder.com/100"
            alt="Cart"
            className="w-20 h-20"
          />
        </div>

        {/* Hover Content */}
        <div className="absolute inset-0 flex flex-col justify-start bg-blue-200 text-black p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out">
          <h3 className="text-xl font-semibold mb-4">Cart Items</h3>
          <ul className="space-y-2">
            <li>- Item 1</li>
            <li>- Item 2</li>
            <li>- Item 3</li>
            <li>- Item 4</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default HoverCart;
