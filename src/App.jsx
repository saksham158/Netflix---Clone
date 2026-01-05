import './App.css'
import Nav from './components/Nav'
import Trending from './components/trending'
import Reasons from './components/Reasons'
import Questions from './components/Questions'
import Subscription from './components/Subscription'
import Footer from './components/Footer'


function App() {
  return (
    <>
     <div className='bg-black text-white'>
       <Nav/>
      <Trending/>
      <Reasons/>
      <Questions/>
      <Subscription/>
      <Footer/>
      
     </div>
    </>
  );
}

export default App;
