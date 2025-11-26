import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

export const App = () => {
  const [data, setdata] = useState([]);
const [index, setIndex] = useState(1)
 
 const  getData  = async()=>{
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=20`
    );
    setdata(await response.data);
    console.log(data);
  }

  useEffect(()=>{
    getData()
  },[index])

  let printImage = <h3> 
    Loading Data.......
  </h3>

  if (data.length > 0) {
    printImage = data.map(function (data, idx) {
      return (
        <a  key={idx}
        href={data.url} target="_blank"> 
        <div className= "image_card">
          <img src={data.download_url} alt="img" className="Img_setting"/>
        </div>
        </a>
      );
    })
  }

  return (
    <div className="Container">
      <div className="header">
        <div className="content">
        <h1>
          gallery
        </h1>
        <h1 className="prevent">  
          .
        </h1>
       
      </div>
      <hr style={{ width:"500px", borderWidth:"3px", borderStyle:"solid", color:"black" }}/>
        </div>
        <div className="img">
          {printImage}
      </div>

    <div className="footer">
        <button className="btn_footer" onClick={()=>{
          if(index > 0)
          {
            setIndex(index - 1 )
            setdata([])
          }
        }}>
          Prev
        </button>
        <div className="index_num">
        {index}

        </div>
        <button className="btn_footer" onClick={()=>{
          setIndex(index + 1)
          setdata([])
        }}>
          Next
        </button>
    </div>


    </div>
  );
};
export default App;
