import React from 'react';

import './index.css';
import './css/App.css';

import Arraycomp from './componenets/Arraycomp';

import Student from './Student';
import Child from './componenets/Child';
import Color from './componenets/Color';
import Demo from './componenets/Demo';

import Func from './componenets/Func';


function App(){
const   handleclick =()=>{
    alert("clciked me");
  }
  var demo1="code"
  //const items=["a","b","c","d"]
const items=[
  {id:1,data:"a"},
  {id:2,data:"b"}
];
  var islog=true;
  return(
    <div>
{/*<h1 className="demo">React App</h1>
<p className={demo1}>basic of react </p>
<h2 style={{color:"red"}}>inline style</h2>
<h5 className="demo2">external css</h5>
<ul>
  {items.map((val,idx)=>
  <li key={idx}>{val}</li>
  )}
</ul>

<p>{2+3}</p>
<p>{islog==true?"hii":"bye"}</p> 

<Student name="devi" age={40} ismar={true}/>

<Student name="devika" age={41} ismar={true}/>

<Child>
<h1>child1</h1>
<h1>child2</h1>
<h1>Child3</h1>
</Child>

<Arraycomp items={items}/>
<Color colour="teal"/>
<Demo value="student"/>
<Demo value={78} />*/}

<Func handleclick={handleclick}/>
    </div>
  )
}

export default App;
