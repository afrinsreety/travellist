import { useState } from 'react'

import '../App.css';
import Logo from './Logo.jsx';
import Form from './Form.jsx';
import  PackingList from './PackingList.jsx';
import  Stats  from './Stats.jsx';


// const initialItems = [
//   { id: 1, description: "Passports", quantity: 2, packed: false },
//   { id: 2, description: "Socks", quantity: 12, packed: true },
// ];



export default function App() {
  const [items, setItems] = useState([]);

  function handleAddItems(item){
    setItems((items)=> [...items, item]); 

  }

  function handleDeleteItems (id){
    setItems((items)=>items.filter((item)=>item.id !== id)); 
  }

  function handleToggleItems (id){
    setItems((items)=>items.map((item)=>item.id === id ?{...item, packed: !item.packed}: item));
  }

  function handleClearList(){
    if(!items.length) return;
     const confirmed = window.confirm("Are you sure you want to clear the list?");
    if(!confirmed) return; 
    setItems([]);
    
  }


  return (
    <div className="app">
      <Logo />
      <Form onAddItems = {handleAddItems}/>
      <PackingList items = {items} onDeleteItem = {handleDeleteItems} onToggleItem={handleToggleItems} clearList={handleClearList}/>
      <Stats items={items}/>

    </div>)}

   
 





function clearList(){

}

