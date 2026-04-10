import logo from "./logo.svg";
import "./App.css";
import { useEffect } from "react";

function App() {

  useEffect(()=>{
    const observer = new IntersectionObserver(function(entries, observer){
      entries.forEach(entry => {
        if(entry.isIntersecting){
          console.log("in view");
          console.log(entry.target);
          entry.target.style.backgroundColor = "red"
        }
      })
    })

    const target = document.getElementById("special");

    observer.observe(target);
  },[])

  return (
    <div className="App">
      <div className="box">1</div>
      <div className="box">2</div>
      <div className="box" id="special">3</div>
      <div className="box">4</div>
      <div className="box">5</div>
    </div>
  );
}

export default App;
