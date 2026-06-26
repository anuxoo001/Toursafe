"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Navbar;
var link_1 = require("next/link");
var image_1 = require("next/image");
var button_1 = require("@/components/ui/button");
var lucide_react_1 = require("lucide-react");
function Navbar() {
    return (<nav className="w-full bg-white shadow-md border-b border-amber-700">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Left side – Logo + Name */}
        <div className="flex items-center gap-3">
          <image_1.default src="\travel-agent-svgrepo-com.svg" alt="Logo" width={40} height={40}/>
          <span className="text-2xl font-bold text-orange-700">Toursafe</span>
        </div>

        {/* Right side – Links + SignOut */}
        <div className="flex items-center gap-4">
          <link_1.default href="/" className="text-orange-700 font-semibold hover:text-orange-800 transition-colors duration-200">
            Home
          </link_1.default>
          <link_1.default href="/contact" className="text-black font-semibold hover:text-orange-700 transition-colors duration-200">
            Contact Us
          </link_1.default>
          <link_1.default href="/" passHref>
            <button_1.Button className="px-6 py-2 bg-orange-700 text-white font-bold rounded-lg hover:bg-orange-800 transition-colors duration-200 shadow-md hover:shadow-lg" onClick={function () { return console.log("Sign out clicked"); }}>
              <lucide_react_1.LogOut className="mr-2 h-4 w-4 text-white"/> Sign Out
            </button_1.Button>
          </link_1.default>
        </div>
      </div>
    </nav>);
}
