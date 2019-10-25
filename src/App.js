import React , { useState, useEffect } from 'react';

import './index.css';

function App() {

  const [ListItems, setListItems] = useState([]) ;
  const [value, setValue] = useState('') ;

  useEffect(() => {     
    var list = [
      {name: 'ali'},
      {name: 'hassan'}
    ];
    setListItems(list);    
  }, [])

  const addItem = () => {           
      var newList = [...ListItems, {name:value}] ;
      setListItems(newList);
      setValue('');
  }
      

  const delItem = (index) => {

      var newList = [...ListItems]; 
      newList.splice(index, 1);
      setListItems(newList);
      
  }

  
  return (

  <React.Fragment>
    
      <div className='main'>        
                Students Names
      </div>

      {ListItems.map((item, index)=>{

        return    (

        <div className='list' key={index}>
          {item.name} 
          <button type='button' onClick={()=>delItem(index)} > Del Item </button>
        </div>  

        );    

      })}
    <br/>

    <input type='text' value={value} onChange={ e=>setValue(e.target.value) }/>
    <br/>
    <br/>
      <button type='button'
      onClick={addItem}
      > Add Item</button> &nbsp;


    </ React.Fragment >


  
);
 
}



export default (App);

