"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Pnavbar;
var react_1 = require("react");
var link_1 = require("next/link");
var lucide_react_1 = require("lucide-react");
var button_1 = require("../ui/button");
function Pnavbar() {
    return (<nav className="w-full bg-gradient-to-b from-black  opacity-90">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <span className="text-2xl font-bold text-white bg-transparent px-3 py-1 rounded-md">
          TourSafe
        </span>
        <link_1.default href="/" passHref>
          <button_1.Button variant="outline" className="bg-red-600 text-white border-red-600 hover:bg-red-700" onClick={function () {
            console.log("Sign out clicked");
        }}>
            <lucide_react_1.LogOutIcon className="mr-2 h-4 w-4 text-white"/> SignOut
          </button_1.Button>
        </link_1.default>
      </div>
    </nav>);
}
