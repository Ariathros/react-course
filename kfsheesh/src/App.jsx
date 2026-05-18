import './App.css'

import { OrderCard } from './components/orderCard'

import Meal1 from './assets/meal1.jpg'
import Meal2 from './assets/meal2.jpg'
import Meal3 from './assets/meal3.jpg'
import Meal4 from './assets/meal4.jpg'
import Meal5 from './assets/meal5.jpg'

function App() {

  return (
    <>
      <div className="header">
        <label className="logo">KFSHEESH</label>
      </div>
      <div className="mainBody">
        <div className="sideBar">
          <div className="sideBarButtonEnabled">Chicken</div>
          <div className="sideBarButtonDisabled">Beef Bowls</div>
          <div className="sideBarButtonDisabled">Sulit Savers</div>
          <div className="sideBarButtonDisabled">Desserts</div>
          <div className="sideBarButtonDisabled">Burger</div>
          <div className="sideBarButtonDisabled">Family Meals</div>
          <div className="sideBarButtonDisabled">Fries & Sides</div>
        </div>
        <div className="itemBox">
          <OrderCard 
            orderDetails="6-PC Bucket Combo" 
            orderImage={Meal1}/>
          <OrderCard 
            orderDetails="8-PC Bucket Combo" 
            orderImage={Meal2}/>
          <OrderCard 
            orderDetails="Garlic Butter Twister Ala Carte" 
            orderImage={Meal3}/>
          <OrderCard 
            orderDetails="Garlic Butter Twister Combo" 
            orderImage={Meal4}/>
          <OrderCard 
            orderDetails="1pc Garlic Butter Chicken Ala Carte" 
            orderImage={Meal5}/>
        </div>
      </div>
    </>
  )
}

export default App
