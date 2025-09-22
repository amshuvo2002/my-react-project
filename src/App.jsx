
import { Suspense } from 'react'
import './App.css'
import Countris from './componant/countries/countris'

const countrisPromise = fetch('https://openapi.programming-hero.com/api/all')
.then(res => res.json())

function App() {

  return (
    <>
      <Suspense fallback={<p>Waiting for the information.....</p>}>
         <Countris countrisPromise={countrisPromise}></Countris>
      </Suspense>
    </>
  )
}

export default App


