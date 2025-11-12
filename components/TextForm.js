import React, {useState} from 'react'




export default function TextForm(props) {
    const handleUpClick = ()=>
    {
        console.log("Uppercase was Clicked");


        let newText=text.toLocaleUpperCase();
        setText(newText);
    }

    const handleLoClick = ()=>
    {
        let newText1=text.toLocaleLowerCase();
        setText(newText1);
    }
    const handleClearClick = ()=>
    {
            let newText2='';
            setText(newText2);
    }

    const handleOnChange= (event)=>
    {
        console.log("OnChange");


        setText(event.target.value)
    }
    


    const [text, setText]= useState("");

    // text="new text";  //wrong way to change the state
    // setText("New Text") //correct Way to change the state

  return (

    <>
    <div>
            <div className="mb-3" >
            
             <h1 style={{color:props.mode === 'dark' ? 'white':'black'} }>{props.heading}</h1>
            <label htmlFor="exampleFormControlTextarea1" className="form-label" style={{color:props.mode === 'dark' ? 'white':'black'} }>Example textarea</label>
            <textarea className="form-control" value={text} onChange={handleOnChange} id="exampleFormControlTextarea1" style= {{backgroundColor: props.mode === 'dark' ? 'grey':'white',color:props.mode === 'dark' ? 'white':'black'}} rows="8"></textarea>
            </div>
            <button className="btn btn-primary mx-2" onClick={handleUpClick}>Convert To UpperCase</button>
            <button className="btn btn-primary mx-2" onClick={handleLoClick}>Convert To LowerCase</button>
            <button className="btn btn-primary mx-2" onClick={handleClearClick}>Clear Text</button>
    </div>
    <div className="container my-3" style= {{color:props.mode === 'dark' ? 'white':'black'} } >
        <h1>Your Text Summary</h1>
        <p>{text.split(" ").length} words and {text.length} characters</p>
        <p>{0.008*text.split(" ").length} Minutes read </p>
        <h2>Preview </h2>
        <p>{text}</p>
    </div>
    </>
  )
}
