import React from "react";
import { Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#13151a]">
      <div className="flex items-center justify-between max-w-full mx-auto px-[50px] py-[15px]">
        <h1 className="text-3xl font-bold text-white m-0">Anonime</h1>

        <a
          href="#"
          className="text-[#a0a0a0] no-underline hover:text-gray-300 transition-colors text-[18px] font-normal"
        >
          Home
        </a>

        <a
          href="#"
          className="text-[#a0a0a0] no-underline hover:text-white transition-colors text-[18px] font-normal"
        >
          List anime
        </a>

        <div>
          <Input
            placeholder="Search anime or movie"
            prefix={<SearchOutlined className="text-gray-400" />}
            className="w-80"
            style={{
              height: "44px",
            }}
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
