import React from "react";
import { useState } from 'react';


function TextForm(props) {
const [notesdata,setnotesdata] = useState("enter text here")

const setnotesdetails=(e)=> {
  setnotesdata(e.target.value)
}
  const toupperCase=()=> {
   setnotesdata(notesdata.toLocaleUpperCase())
  }

   const toLowerCase=()=> {
   setnotesdata(notesdata.toLocaleLowerCase())
  }
    const clearText=()=> {
   setnotesdata('')
  }
  return (
    <>
    <div className="container">
 <form class="m-3">
        <div class="mb-3">
          <h3>{props.Heading}</h3>
          
          <textarea
            class="form-control"
            rows="3"
            onChange={setnotesdetails}
            value={notesdata}

          ></textarea>
          <button type="button" class="btn btn-primary m-2" onClick={(e)=>toupperCase()}>To Upper case</button>
          <button type="button" class="btn btn-primary m-2" onClick={(e)=>toLowerCase()}>To Lower case</button>
          <button type="button" class="btn btn-primary m-2" onClick={(e)=>clearText()}>Clear Text</button>
        </div>
        <div>
          <h2>Your Text Summery</h2>
          <p>{notesdata.split(" ").filter(word => word.trim() !== "").length}: words, {notesdata.length} Characters</p>
          <p>{(0.08*(notesdata.trim().split(/\s+/+"")).length)} Minutes to Read</p>
          <h4>Preview</h4>
          <p>{notesdata}</p>
        </div>
      </form>
    </div>
    </>
  );
}

export default TextForm;
