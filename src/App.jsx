import Counter from './Counter'
import Batsman from './Batsman'
import Baller from './Baller'
import Posts from './Posts'
import Friends from './Friends'
import Users from './Users'
import './App.css'
import { Suspense } from 'react'

// Posts API
const fetchPosts=fetch('https://jsonplaceholder.typicode.com/posts')
  .then(response=> response.json())

// user API
const fetchUser=fetch('https://jsonplaceholder.typicode.com/users')
  .then(res=>res.json())

// Friends
const fetchFriends= async ()=>{
  const res=await fetch('https://jsonplaceholder.typicode.com/users')
  return res.json();
}


function App() {
// http://localhost:5173/

  const friendsPromise=fetchFriends();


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

      <Suspense fallback={<h3>Friends are Coming..</h3>}>
        <Friends friendsPromise={friendsPromise}></Friends>
      </Suspense>

      {/* <Suspense fallback={<h1 style={{color:'green'}}>Post Loading....</h1>}>
        <Posts fetchPosts={fetchPosts}></Posts>
      </Suspense>

      <Suspense fallback={<p>Loading...</p>}>
          <Users fetchUser={fetchUser}></Users>
      </Suspense> */}

      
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
