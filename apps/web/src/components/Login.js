"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Login;
var react_1 = require("react");
var navigation_1 = require("next/navigation"); // ✅ imported
var Navbar_1 = require("@/components/Navbar");
function Login() {
    var _a = (0, react_1.useState)("tourist"), activeTab = _a[0], setActiveTab = _a[1];
    var router = (0, navigation_1.useRouter)(); // ✅ initialize router here
    return (<div className=" min-h-screen text-white flex flex-col">
      <Navbar_1.default />

      <div className="flex flex-col items-center justify-center flex-1 py-10">
        <h1 className="text-4xl font-bold mb-8">Login to Portal.</h1>

        {/* Tabs */}
        <div className="flex space-x-4 mb-8">
          <button onClick={function () { return setActiveTab("tourist"); }} className={"px-6 py-2 rounded ".concat(activeTab === "tourist" ? "bg-white text-black" : "bg-white-700")}>
            Tourist Department
          </button>
          <button onClick={function () { return setActiveTab("police"); }} className={"px-6 py-2 rounded ".concat(activeTab === "police" ? "bg-white text-black" : "bg-white-700")}>
            Police Department
          </button>
        </div>

        {/* Form Container */}
        <div className="p-8 rounded shadow-md w-full max-w-md">
          {activeTab === "tourist" ? (<form className="flex flex-col space-y-4" onSubmit={function (e) {
                e.preventDefault();
                // Add your login logic here
                router.push("/department/dashboard"); // ✅ now works
            }}>
              <label className="flex flex-col">
                Phone No
                <input type="tel" name="phone" required className="p-2 rounded text-white border border-white opacity-50"/>
              </label>

              <label className="flex flex-col">
                Password
                <input type="text" name="password" required className="p-2 rounded text-white border border-white opacity-50"/>
              </label>

              <button type="submit" className="bg-white text-black px-6 py-2 rounded mt-4">
                Login as Tourist
              </button>
            </form>) : (<form className="flex flex-col space-y-4" onSubmit={function (e) {
                e.preventDefault();
                // Add your police login logic here
                router.push("/police/dashboard");
            }}>
              <label className="flex flex-col">
                Police ID
                <input type="text" name="policeId" required className="p-2 rounded text-white  border border-white opacity-60"/>
              </label>

              <label className="flex flex-col">
                Password
                <input type="text" name="password" required className="p-2 rounded text-white border border-white opacity-60"/>
              </label>

              <button type="submit" className="bg-white text-black px-6 py-2 rounded mt-4">
                Login as Police
              </button>
            </form>)}
        </div>
      </div>
    </div>);
}
