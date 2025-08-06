import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import React, { useState } from 'react';
import Alert from './components/Alert';
//import About from './components/About';

function App() {
  const [mode, setMode] = useState('light'); //whether dark mode is enabled or not
  const [text, setText] = useState('Enable Dark Mode');
  const [alert, setAlert] = useState(null); //text
  //const [theme, setTheme] = useState(null); //theme
  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    })
    setTimeout(() => {
      setAlert(null);
    }, 1500)
  }

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      setText('Enable Light Mode');
      document.body.style.backgroundColor = 'rgb(14 30 47)';
      showAlert('Dark mode has been enabled', 'success');
    }
    else {
      setMode('light');
      setText('Enable Dark Mode');
      document.body.style.backgroundColor = 'white';
      showAlert('Light mode has been enabled','success');
    }
  }
  /*const selectTheme = (theme) => {
    if (theme === 'pastel') {
      setTheme('pastel');
      document.body.style.backgroundColor = '#b8e0d2';
      showAlert('Pastel theme has been enabled','success');
    }
    else if(theme === 'bluish'){
      setTheme('bluish');
      document.body.style.backgroundColor = 'blue';
      showAlert('Bluish theme has been enabled','success');
    }
  }*/
  return (
    <>
    
    <Navbar title="title" mode={mode} /*theme={theme} selectTheme={selectTheme}*/ text={text} toggleMode={toggleMode} />
    <Alert alert={alert}/>
    <div className="container my - 3">
      <TextForm heading = "Enter your text here" mode={mode} showAlert={showAlert} />
    </div>
    </>
  );
}

export default App;
