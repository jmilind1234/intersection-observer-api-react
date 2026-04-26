import React, { useEffect } from "react";
import logo from "./logo.svg";
import "./App.css";

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          console.log("Entry target is ", entry.target.classList.add("highlighted"));
        }
      });
    });

    const target = document.querySelector("#special");
    observer.observe(target as HTMLElement);

    return function(){
      observer.unobserve(target as HTMLElement);
    }
  }, []);

  return (
    <div className="App">
      <div className="box">1</div>
      <div className="box">2</div>
      <div className="box" id="special">
        3
      </div>
      <div className="box">4</div>
      <div className="box">5</div>
    </div>
  );
}

export default App;
