import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import { LC, NC, SC, UC } from './Data/data';

function App() {
  let [UpperCase,setUpperCase]=useState(false)
  let [LowerCase,setLowerCase]=useState(false)
  let [Numbers,setNumbers]=useState(false)
  let [Symbols,setSymbols]=useState(false)
  let [passLen,setPassLen]=useState(10)
  let [finalPass,setFinalPass]=useState('')
  let generatePass=()=>{
    let pass=''
    let finalPassword=''
    if(UpperCase || LowerCase || Numbers || Symbols){
        if(UpperCase) pass+=UC
        if(LowerCase) pass+=LC
        if(Numbers) pass+=NC
        if(Symbols) pass+=SC
        for(let i=0;i<passLen;i++){
          finalPassword+=pass[Math.floor(Math.random()*pass.length)]
        }
        setFinalPass(finalPassword)
    }
    else{
      alert('Select atleast one checkbox..')
    }
  }
  let copyText=()=>{
    navigator.clipboard.writeText(finalPass)
  }
  return (
    <div className="App">
      <div className='passBox'>
        <h3>Password Generator</h3>
        <div className='passInput'>
              <input type='text' readOnly value={finalPass}/>
              <button onClick={copyText}>Copy</button>
        </div>
        <div className='passLen'>
            <label>Password Length</label>
            <input type='number' min={10} max={20} value={passLen} onChange={(event)=>setPassLen(event.target.value)}/>
        </div>
        <div className='selectBox'>
            <label>UpperCase</label>
            <input type='checkbox' checked={UpperCase} onChange={()=>setUpperCase(!UpperCase)}/>
        </div>
        <div className='selectBox'>
            <label>LowerCase</label>
            <input type='checkbox'checked={LowerCase} onChange={()=>setLowerCase(!LowerCase)}/>
        </div>
        <div className='selectBox'>
            <label>Numbers</label>
            <input type='checkbox' checked={Numbers} onChange={()=>setNumbers(!Numbers)}/>
        </div>
        <div className='selectBox'>
            <label>Symbols</label>
            <input type='checkbox'checked={Symbols} onChange={()=>setSymbols(!Symbols)}/>
        </div>
        <button onClick={generatePass}>Generate</button>
      </div>
    </div>
  );
}

export default App;
