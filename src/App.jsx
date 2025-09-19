import Counter from './Counter'
import Batsman from './Batsman'
import Baller from './Baller'
import './App.css'

function App() {

  function handleClick() {
    alert('I am Click')
  }
  const handleClick3 = () => {
    alert('Clicked from arrow function')
  }
  const handleAdd5= (num)=>{
    const result= num+10;
    alert(result)
  }

  return (
    <>

      <h3>Vite + React</h3>
      <Baller></Baller>

      <Batsman></Batsman>
      <Counter></Counter>

      {/* Using Normal Function */}
      <button onClick={handleClick}>Click Here</button>
      <button onClick={function handleClick2() {
        alert('I am Clicked')
      }}>Click Here</button>
      <br /><br />
      {/* Using arrow function */}
      <button onClick={handleClick3}>Click3</button>
      <button onClick={() =>alert('Clicked from arrow function')}>Click4</button>
      <br /><br />
      {/* Using Parameter */}
      <button onClick={()=>handleAdd5(5)}>Click to add</button>
    </>
  )
}

export default App
