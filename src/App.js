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
  const [isPastel, setIsPastel] = useState(false);
  const [isBluish, setIsBluish] = useState(false);
  const [theme, setTheme] = useState(null);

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
    if (theme) {
      // If theme is active, block dark/light toggle
      showAlert("Disable the current theme to switch dark/light mode", "warning");
      return;
    }
    const newMode = mode === 'light' ? 'dark' : 'light';
    setMode(newMode);
    setText(`Enable ${newMode === 'light' ? 'Dark' : 'Light'} Mode`);
    showAlert(`${newMode.charAt(0).toUpperCase() + newMode.slice(1)} mode has been enabled`, 'success');

    if (!theme) {
      // use newMode directly here instead of mode
      if (newMode === 'dark') {
        document.body.style.backgroundColor = '#0e1e2f';
      } else {
        document.body.style.backgroundColor = 'white';
      }
    }
  };

  const applyModeBackground = (targetMode) => {
    if (targetMode === 'dark') {
      document.body.style.backgroundColor = '#0e1e2f';
    } else {
      document.body.style.backgroundColor = 'white';
    }
  };
  const selectTheme = (theme) => {
    
    if (theme === 'pastel') {
      const newPastelState = !isPastel;
      setIsPastel(newPastelState);
      setIsBluish(false); // turn off bluish if pastel is on

      if (newPastelState) {
        setTheme('pastel');
        setMode('light'); // force light mode
        document.body.style.backgroundColor = 'rgba(189, 224, 254, 1)';
        showAlert('Pastel theme has been enabled', 'success');
      } else {
        setTheme(null);
        applyModeBackground(mode);
      }
    } 
    else if (theme === 'bluish') {
      const newBluishState = !isBluish;
      setIsBluish(newBluishState);
      setIsPastel(false); // turn off pastel if bluish is on
      setMode('light');

      if (newBluishState) {
        setTheme('bluish');
        setMode('light'); // force light mode
        document.body.style.backgroundColor = '#76c893';
        showAlert('Bluish theme has been enabled', 'success');
      } else {
        setTheme(null);
        applyModeBackground(mode);
      }
    }
  };

  return (
    <>
    
    <Navbar
      title="title"
      mode={mode}
      theme={theme}
      selectTheme={selectTheme}
      toggleMode={toggleMode}
      text={text}
    />
    <Alert alert={alert}/>
    <div className="container my - 3">
      <TextForm heading = "Enter your text here" mode={mode} theme={theme} showAlert={showAlert} />
    </div>
    </>
  );
}

export default App;
