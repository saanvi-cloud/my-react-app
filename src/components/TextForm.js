import React, {useState} from 'react';
import './TextForm.css';

export default function TextForm(props) {
  const [text, setText] = useState("");
  const handleOnChange = (event) => {
    console.log("On Change")
    setText(event.target.value)
  }
  const handleUpClick = () => {
    let newText = text.toUpperCase();
    setText(newText)
    props.showAlert("Converted to uppercase", "success");
  }
  const handleLowClick = () => {
    let newText = text.toLowerCase();
    setText(newText)
    props.showAlert("Converted to lowercase", "success");
  }
  const handleSentenceClick = () => {
    let newText = text.toLowerCase().replace(/^\s*\w|[!.?]\s*\w/g, (match) => match.toUpperCase());
    setText(newText)
    props.showAlert("Converted to sentence case", "success");
  }
  const handleTitleClick = () => {
    let newText = text.toLowerCase().replace(/\b\w/g, (match) => match.toUpperCase())
    setText(newText)
    props.showAlert("Converted to title case", "success");
  }
  const handleClearClick = () => {
    let newText = "";
    setText(newText)
    props.showAlert("Text cleared", "success");
  }
  return (
    <>
    <div className='container' style={{color: props.mode === 'light' || props.theme === 'pastel' || props.theme === 'bluish' ? 'black' : 'white'}}>
      <h1>{props.heading}</h1>
      <div className = "mb-3">
        <textarea className = "form-control" value = {text} onChange = {handleOnChange} style={{backgroundColor: props.mode === 'light' || props.theme === 'pastel' || props.theme === 'bluish' ?'white':'#212529', color: props.mode === 'light' || props.theme === 'pastel' || props.theme === 'bluish' ?'black':'white'}} id="myBox" rows="8"></textarea>
      </div>
      <button className={`btn mx-1 ${props.mode === 'light'?'custom-button-light':'custom-button-dark'}`} onClick = {handleUpClick}>Convert to Uppercase</button>
      <button className={`btn mx-1 ${props.mode === 'light'?'custom-button-light':'custom-button-dark'}`} onClick = {handleLowClick}>Convert to Lowercase</button>
      <button className={`btn mx-1 ${props.mode === 'light'?'custom-button-light':'custom-button-dark'}`} onClick = {handleSentenceClick}>Convert to Sentence case</button>
      <button className={`btn mx-1 ${props.mode === 'light'?'custom-button-light':'custom-button-dark'}`} onClick = {handleTitleClick}>Convert to Title case</button>
      <button className={`btn mx-1 ${props.mode === 'light'?'custom-button-light':'custom-button-dark'}`} onClick = {handleClearClick}>Clear</button>

    </div>
    <div className ="container my-3" style={{color: props.mode === 'light' || props.theme === 'pastel' || props.theme === 'bluish' ?'black':'white'}}>
      <h1>Your text summary</h1>
      <p>{text.split(" ").length} words and {text.length} characters</p>
      <p>{0.008 * text.split(" ").length} Minutes read</p>
      <h2>Preview</h2>
      <p>{text.length>0?text:"Enter something in the textbox above to preview it here"}</p>
    </div>
    </>
  )
}
