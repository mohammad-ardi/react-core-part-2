import { Suspense } from 'react';
import './App.css';
import Meals from './Components/Meals/Meals';
import Navbar from './Components/Navbar/Navbar';

function App() {
  const foodResData = fetch('https://www.themealdb.com/api/json/v1/1/search.php?f=a')
  .then((res)=> res.json());
  // console.log(foodResData)

  return (
    <>
    <Navbar></Navbar>
    <Suspense fallback={<h1>Menu Loading....</h1>}>
      <Meals foodResData={foodResData}></Meals>
    </Suspense>
    </>
  )
}

export default App
