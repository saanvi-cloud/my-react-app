import React, {useState} from 'react'

export default function TextForm(props) {
  const [text, setText] = useState("");
  const handleOnChange = (event) => {
    console.log("On Change")
    setText(event.target.value)
  }
  const handleUpClick = () => {
    console.log("UpperCase clicked");
    let newText = text.toUpperCase();
    setText(newText)
  }
  const handleLowClick = () => {
    console.log("LowerCase clicked");
    let newText = text.toLowerCase();
    setText(newText)
  }
  const handleSentenceClick = () => {
    console.log("Sentece Case clicked");
    let newText = text.toLowerCase().replace(/^\s*\w|[!.?]\s*\w/g, (match) => match.toUpperCase());
    setText(newText)
  }
  const handleTitleClick = () => {
    console.log("Title Case clicked");
    let newText = text.toLowerCase().replace(/\b\w/g, (match) => match.toUpperCase())
    setText(newText)
  }
  const handleClearClick = () => {
    console.log("Clear clicked");
    let newText = "";
    setText(newText)
  }
  return (
    <>
    <div className='container'>
      <h1>{props.heading}</h1>
      <div className = "mb-3">
        <textarea className = "form-control" value = {text} onChange = {handleOnChange} id="myBox" rows="8"></textarea>
      </div>
        <button className="btn btm-primary mx-2" onClick = {handleUpClick}>Convert to Uppercase</button>
        <button className="btn btm-primary mx-2" onClick = {handleLowClick}>Convert to Lowercase</button>
        <button className="btn btm-primary mx-2" onClick = {handleSentenceClick}>Convert to Sentence case</button>
        <button className="btn btm-primary mx-2" onClick = {handleTitleClick}>Convert to Title case</button>
        <button className="btn btm-primary mx-2" onClick = {handleClearClick}>Clear</button>

      </div>
    <div className ="container">
      <h1>Your text summary</h1>
      <p>{text.split(" ").length} words and {text.length} characters</p>
      <p>{0.008 * text.split(" ").length} Minutes read</p>
      <h2>Preview</h2>
      <p>{text}</p>
    </div>
    </>
  )
}
