import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import style from "styled-components"
import 'bootstrap/dist/css/bootstrap.min.css';

const StyledButton = style.button`
  background-color: #007bff;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
`
const Page1 = style.div`

  background-color: #30c1e6;
  padding: 40px;
  font-family: Arial, sans-serif;
`;
const Page2 = style.div`

  background-color: #78ea47;
  padding: 40px;
  font-family: Arial, sans-serif;
`;
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Page1>
    <h1>Welcome to My Styled App page1</h1><object data="" type=""></object>
    <button className="btn btn-primary">Primary</button>
                    <button className="btn btn-secondary">Secondary</button>
                    <button className="btn btn-success">Success</button>
                    <button className="btn btn-danger">Danger</button>
                    <button className="btn btn-warning">Warning</button>
                    <button className="btn btn-info">Info</button>
                    
    </Page1>
    <br/>
    <br/>
    <Page2>
    <h1>Welcome to My Styled App page 2</h1><object data="" type=""></object>
    <button className="btn btn-primary">Primary</button>
                    <button className="btn btn-light">Light</button>
                    <button className="btn btn-dark">Dark</button>
                    <button className="btn btn-outline-primary">Primary</button>
                    <button className="btn btn-outline-success">Success</button>
                    <button className="btn btn-outline-danger">Danger</button>
    </Page2>
    
      
    </>
  )
}

export default App
