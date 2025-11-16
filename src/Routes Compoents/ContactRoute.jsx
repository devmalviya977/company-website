import React from "react";
import ContactUs from "../Pages/ContactUs";

const ContactRoute = () => {
  return (
    <div className="pt-20 bg-[#F2FEFF]">
      <div className="bg-[#242424] text-white px-4 py-8">
        <h1 className=" text-5xl md:text-7xl mt-10">
          keen to
          <br />
          work with us?{" "}
        </h1>
        <hr />
      </div>
      <ContactUs />
    </div>
  );
};

export default ContactRoute;
