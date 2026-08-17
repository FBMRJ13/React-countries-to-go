
import { Suspense } from 'react';
import './App.css'
import Country from './Components/Countries/Country'

const fetchData= async()=>{
  const url="https://openapi.programming-hero.com/api/all";
  const res=await fetch(url);
  return res.json();
  
  
}

function App() {
  const countriesPromise=fetchData();

  return (
    <>

    <h1>count:{}</h1>
      <Suspense fallback='data is loading.....'>
        <Country countriesPromise={countriesPromise}></Country>
      </Suspense>

              
           
    </>
  )
}

export default App
