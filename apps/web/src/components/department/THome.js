"use client";
"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = THome;
var react_1 = require("react");
var lucide_react_1 = require("lucide-react");
var tourist_1 = require("@/constants/tourist");
var navigation_1 = require("next/navigation");
var Tnavabar_1 = require("@/components/department/Tnavabar");
var button_1 = require("../ui/button");
var card_1 = require("../ui/card");
function THome() {
    var router = (0, navigation_1.useRouter)();
    var _a = (0, react_1.useState)(null), selectedEFIR = _a[0], setSelectedEFIR = _a[1];
    var _b = (0, react_1.useState)(null), approvalStatus = _b[0], setApprovalStatus = _b[1];
    var _c = (0, react_1.useState)(""), query = _c[0], setQuery = _c[1];
    var handleAddTourist = function () {
        router.push("/department/add-tourist");
    };
    var handleApprove = function () { return setApprovalStatus("✅ EFIR Approved"); };
    var handleDisapprove = function () { return setApprovalStatus("❌ EFIR Disapproved"); };
    // Filter tourists based on search query
    var displayedTourists = query
        ? tourist_1.tourist.filter(function (t) {
            return t.name.toLowerCase().includes(query.toLowerCase());
        })
        : tourist_1.tourist;
    return (<div className="min-h-screen flex flex-col bg-white text-black">
      {/* Navbar */}
      <Tnavabar_1.default />

      {/* Dashboard Header + Add Tourist Button */}
      <div className="mt-20 flex justify-between items-center px-10">
        <h1 className="text-5xl font-bold text-orange-700">Tourist Dashboard</h1>
        <button_1.Button className="px-6 py-2 bg-orange-700 text-white font-bold rounded-lg hover:bg-orange-800 transition-colors duration-200 shadow-md hover:shadow-lg" onClick={handleAddTourist}>
          Add Tourist
        </button_1.Button>
      </div>

      {/* Search Bar */}
      <div className="mt-6 px-10 max-w-2xl">
        <div className="relative">
          <input type="text" value={query} onChange={function (e) { return setQuery(e.target.value); }} placeholder="Search Tourist by Name..." className="w-full pl-10 pr-4 py-2 rounded-lg border border-amber-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200"/>
          <lucide_react_1.Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400"/>
        </div>
      </div>

      {/* Table Section */}
      <div className="mt-6 flex flex-col items-center px-10 w-full flex-1">
        <div className="w-full max-w-7xl">
          <table className="w-full text-black rounded-lg shadow-xl border border-amber-700 overflow-hidden">
            <thead className="bg-amber-700 text-white">
              <tr>
                <th className="py-3 px-4 text-left">Name</th>
                <th className="py-3 px-4 text-left">Destination</th>
                <th className="py-3 px-4 text-left">Duration</th>
                <th className="py-3 px-4 text-left">Public Key</th>
                <th className="py-3 px-4 text-left"></th>
              </tr>
            </thead>
            <tbody className="bg-orange-50">
              {displayedTourists.length > 0 ? (displayedTourists.map(function (trip) { return (<tr key={trip.id} className="border-b border-amber-300 hover:bg-orange-100 transition-colors">
                    <td className="py-3 px-4">{trip.name}</td>
                    <td className="py-3 px-4">{trip.destination}</td>
                    <td className="py-3 px-4">{trip.duration}</td>
                    <td className="py-3 px-4 break-all">{trip.publicKey}</td>
                    <td className="py-3 px-4 flex justify-end gap-2">
                      <button_1.Button className="bg-red-600 text-white px-4 py-1 rounded-full shadow hover:bg-red-700 transition-colors" onClick={function () { return alert("Delete tourist with ID: ".concat(trip.id)); }}>
                        Delete
                      </button_1.Button>
                      <a href={"https://www.google.com/maps/search/?api=1&query=".concat(trip.lastLocation.lat, ",").concat(trip.lastLocation.lng)} target="_blank" rel="noopener noreferrer" className="bg-orange-700 text-white px-4 py-1 rounded-full shadow hover:bg-orange-800 transition-colors flex items-center justify-center">
                        Track
                      </a>
                      <button_1.Button disabled={!trip.efir} className={"px-4 py-1 rounded-full shadow transition-colors ".concat(trip.efir
                ? "bg-amber-600 text-white hover:bg-amber-700"
                : "bg-gray-400 text-gray-200 cursor-not-allowed")} onClick={function () {
                if (trip.efir) {
                    setSelectedEFIR(trip);
                    setApprovalStatus(null);
                }
            }}>
                        {trip.efir ? "EFIR" : "No EFIR"}
                      </button_1.Button>
                    </td>
                  </tr>); })) : (<tr>
                  <td colSpan={5} className="py-4 text-center text-red-600 font-semibold">
                    No tourist found with that name.
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>
      </div>

      {/* EFIR Modal */}
      {selectedEFIR && (<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-96 p-6 relative shadow-xl">
            <button className="absolute top-2 right-2 text-gray-500 hover:text-gray-700" onClick={function () { return setSelectedEFIR(null); }}>
              <lucide_react_1.X />
            </button>
            <h2 className="text-xl font-bold mb-4">EFIR Details</h2>
            <p className="mb-3 text-sm">{selectedEFIR.efir}</p>

            <div className="text-sm mb-4">
              <p>
                <strong>Name:</strong> {selectedEFIR.name}
              </p>
              <p>
                <strong>Tourist ID:</strong> {selectedEFIR.id}
              </p>
              <p>
                <strong>Last Location:</strong> {selectedEFIR.lastLocation.lat},{" "}
                {selectedEFIR.lastLocation.lng}
              </p>
            </div>

            {approvalStatus ? (<p className="font-semibold text-green-700 mb-4">{approvalStatus}</p>) : (<div className="flex justify-end gap-4 mb-4">
                <button_1.Button className="bg-green-600 text-white px-4 py-1 rounded-full hover:bg-green-700" onClick={handleApprove}>
                  Approve
                </button_1.Button>
                <button_1.Button className="bg-red-600 text-white px-4 py-1 rounded-full hover:bg-red-700" onClick={handleDisapprove}>
                  Disapprove
                </button_1.Button>
              </div>)}
            <button_1.Button className="bg-gray-500 text-white px-4 py-1 rounded-full hover:bg-gray-600" onClick={function () { return setSelectedEFIR(null); }}>
              Close
            </button_1.Button>
          </div>
        </div>)}

      {/* Feedback Section */}
      <div className="mt-20 w-full flex flex-col items-center px-10">
        <h2 className="text-2xl font-bold text-amber-700 mb-6 flex items-center gap-2">
          <lucide_react_1.MessageSquare className="w-6 h-6 text-orange-600"/> User Feedback
        </h2>

        <div className="w-full flex flex-row flex-wrap justify-center gap-6">
          {[
            {
                id: 1,
                user: "Amit Kumar",
                feedback: "The Tourist Department Dashboard is very easy to navigate and manage tourist information.",
                rating: 5,
            },
            {
                id: 2,
                user: "Priya Sharma",
                feedback: "I like the clean design and the way trips are listed. It makes my work faster.",
                rating: 4,
            },
            {
                id: 3,
                user: "Rohan Verma",
                feedback: "The dashboard loads quickly and securely stores all my data. Great job!",
                rating: 5,
            },
        ].map(function (item) { return (<card_1.Card key={item.id} className="w-[320px] mb-6 p-5 rounded-lg bg-orange-50 border-l-4 border-l-orange-600 shadow hover:shadow-lg transition">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <lucide_react_1.User className="w-5 h-5 text-orange-600"/>
                  <span className="font-semibold text-lg text-black">{item.user}</span>
                </div>
                <span className="flex gap-1">
                  {__spreadArray([], Array(item.rating), true).map(function (_, i) { return (<lucide_react_1.Star key={i} className="w-4 h-4 text-yellow-500"/>); })}
                  {__spreadArray([], Array(5 - item.rating), true).map(function (_, i) { return (<lucide_react_1.Star key={i + item.rating} className="w-4 h-4 text-gray-400"/>); })}
                </span>
              </div>
              <div className="flex items-start gap-2">
                <lucide_react_1.MessageSquare className="w-4 h-4 text-orange-600 mt-1"/>
                <p className="text-gray-700 text-sm">{item.feedback}</p>
              </div>
            </card_1.Card>); })}
        </div>
      </div>

      {/* Footer Section */}
      <footer className="w-full bg-amber-700 text-white text-center py-4 mt-12 rounded-t-xl">
        &copy; {new Date().getFullYear()} TourSafe Tourist Dashboard. All rights reserved.
      </footer>
    </div>);
}
