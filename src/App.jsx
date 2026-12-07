import React, { useState } from "react";

function App() {
  const [text, setText] = useState("");

  const changeToUpperCase = () => {
    setText(text.toUpperCase());
  };

  const changeToLowerCase = () => {
    setText(text.toLowerCase());
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-blue-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-[710px] bg-white rounded-2xl shadow-xl shadow-blue-900/15 overflow-hidden border border-blue-100">
        <div className="bg-gradient-to-r from-blue-200 to-blue-300 py-7 px-4 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">
            Text Case Converter
          </h1>
        </div>

        <div className="p-5 sm:p-8">
          <input
            type="text"
            placeholder="Enter value"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full border-2 border-blue-300 rounded-xl px-4 py-3 text-xl sm:text-2xl text-slate-900 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all placeholder:text-slate-400"
          />

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-7">
            <button
              onClick={changeToUpperCase}
              className="w-full sm:w-[250px] bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-lg sm:text-xl font-bold py-4 px-6 rounded-xl transition-all duration-200 shadow-md shadow-blue-200"
            >
              UPPERCASE
            </button>

            <button
              onClick={changeToLowerCase}
              className="w-full sm:w-[235px] bg-blue-500 hover:bg-blue-600 active:scale-95 text-white text-lg sm:text-xl font-bold py-4 px-6 rounded-xl transition-all duration-200 shadow-md shadow-blue-200"
            >
              lowercase
            </button>
          </div>

          <div className="mt-8">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              Result:
            </h2>

            <div className="min-h-[75px] w-full bg-blue-100 rounded-xl px-5 py-4 flex items-center break-all">
              <p className="text-xl sm:text-2xl font-bold text-slate-900">
                {text || "Your converted text will appear here..."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
