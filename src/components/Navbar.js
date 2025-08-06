import React from 'react'
import PropTypes from 'prop-types'

export default function Navbar(props) {
  return (
    <>
    <nav className ={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`}>
      <div className ="container-fluid">
        <a className ="navbar-brand" href="/">{props.title}</a>
        <button className ="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className ="navbar-toggler-icon"></span>
        </button>
        <div className ="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className ="navbar-nav me-auto mb-2 mb-lg-0">
            <li className ="nav-item">
              <a className ="nav-link active" aria-current="page" href="/">Home</a>
            </li>
            <li className ="nav-item">
              <a className ="nav-link" href="/">{props.aboutText}</a>
            </li>
          </ul>
          {/*<form className ="d-flex" role="search">
            <input className ="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
            <button className ="btn btn-outline-primary" type="submit">Search</button>
          </form>*/}
          {/*<div className={`form-check form-switch text-${
            props.mode === 'light' || 
            props.mode === 'pastel' || 
            props.mode === 'bluish' ? 
            'dark': 'light'}`}>
            <input className="form-check-input" onClick={() => props.selectTheme('pastel')} type="checkbox" role="switch" id="switchCheckDefault"/>
            <label className="form-check-label" htmlFor="switchCheckDefault">Pastel Theme</label>
          </div>
          <div className={`form-check form-switch text-${
            props.mode === 'light' || 
            props.mode === 'pastel' || 
            props.mode === 'bluish' ? 
            'dark': 'light'}`}>
            <input className="form-check-input" onClick={() => props.selectTheme('bluish')} type="checkbox" role="switch" id="switchCheckChecked"/>
            <label className="form-check-label" htmlFor="switchCheckChecked">Bluish Theme</label>
          </div>*/}
          <div className={`form-check form-switch text-${
            props.mode === 'light'? 'black': 'white'}`}>
            <input className="form-check-input" onClick={props.toggleMode} type="checkbox" id="flexSwitchCheckDefault" />
            <label className="form-check-label" htmlFor="flexSwitchCheckDefault">{props.text}</label>
          </div>
          {/*
          <div class={`form-check form-check-inline text-${props.theme === 'pastel'?'dark':'light'}`}>
            <input class="form-check-input pastel" onClick={() => props.selectTheme('pastel')} type="radio" name="inlineRadioOptions" id="inlineRadio1" value="option1"/>
            <label class="form-check-label" for="inlineRadio1">Pastel Theme</label>
          </div>
          <div class={`form-check form-check-inline text-${props.theme === 'bluish'?'dark':'light'}`}>
            <input class="form-check-input bluish" onClick={() => props.selectTheme('bluish')} type="radio" name="inlineRadioOptions" id="inlineRadio2" value="option2"/>
            <label class="form-check-label" for="inlineRadio2">Bluish Theme</label>
          </div>
          */}
        </div>
      </div>
    </nav>
    </>
  )
}

Navbar.propTypes = {
  title: PropTypes.string, 
  aboutText: PropTypes.string
}

Navbar.defaultProps = {
  title: 'Set title here', 
  aboutText: 'Set about text here'
};
