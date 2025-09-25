import { useCallback, useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [length, setlength] = useState(8);
  const [Noallowed, setNoallowed] = useState(false);
  const [Charallowed, setCharallowed] = useState(false);
  const [password, setpassword] = useState("");

  //we will use useref hook to copy the generated pass
  const passref = useRef(null);

  const passgenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (Noallowed) str += "0123456789";
    if (Charallowed) str += "!@#$%^&*-+[]{}~";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);

      pass += str.charAt(char);
    }

    setpassword(pass);
  }, [length, Noallowed, Charallowed, setpassword]);

  /* when making a password generator we need to call the 
 character button and the number button when we want to 
 use it in the password so usecalback will be used here 
 it lets you cache a function 
defination between rerenders  its syntax is 
const cached funtion = usecallback(fn, dependencies)*/

  const copypasstoclipboard = useCallback(() => {
    passref.current?.select();
    window.navigator.clipboard
      .writeText(password)
      .then(() => console.log("passwrod copied"));
  }, [password]);

  /* to call the function we will use the useeffect method as 
the fuction independent cant be called because of so many re
renders so we use usestate  as whenver any of the funcion is
clicked or operated the function will get called automatically   */

  useEffect(() => {
    passgenerator();
  }, [length, Noallowed, Charallowed, passgenerator]);

  return (
    <>
    
    <div className="w-full h-screen flex  flex-col items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600">
      <h1 className="text-center text-2xl font-bold  p-6">PASSWORD GENERATOR</h1>
       <div className="w-full max-w-lg  bg-white rounded-2xl shadow-lg px-15 py-12 space-y-9">
        <div
          className="flex shadow rounded-lg overflow-hidden 
      mb-4"
        >
          <input
            type="text"
            value={password}
            className="outline-none w-full py-1 px-3"
            placeholder="password"
            readOnly
            ref={passref}
          />
          <button
            onClick={copypasstoclipboard}
            className="outline-none bg-blue-700 text-white
          px-3 py-2 shrink-0"
          >
            copy
          </button>
        </div>
        <div className="flex text-sm gap-x-4 py-6">
          <div className="flex items-center gap-x-1">
            <input
              type="range"
              min={6}
              max={100}
              value={length}
              className="cursor-pointer"
              onChange={(e) => { setlength(Number(e.target.value)); }
            }

            />
            <label>Length: {length}</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              id="numberInput"
              onChange={(e) => {
                setNoallowed((prev) => !prev);
              }}
            />
            <label htmlFor="numberInput">Numbers</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              id="charInput"
              onChange={(e) => {
                setCharallowed((prev) => !prev);
              }}
            />
            <label htmlFor="charInput">Character</label>
          </div>
        </div>
      </div>
      </div>
    </>
  );
}

export default App;
