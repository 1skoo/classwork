import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0)
  const [color, setColor] = useState('gray')
  // useEffect(() => {
  //   document.title = 'Color: ${color}'
  // }, [color]) 
  useEffect(() => {
    document.title = `Color: ${color}`
  }, [color]) 
  return (
    <div className="App" style={{
      background:color
    }}>
      <h2 id='hd'> Color: {color}</h2>
      <button id='b1' onClick={() => setColor("red")}>Red</button>
      <button id='b1' onClick={() => setColor("green")}>Green</button>
      <button id='b1' onClick={() => setColor("blue")}>Blue</button>
    </div>
  );
}

export default App;
