import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [amount,setAmount] = useState('');
  const [dateTime,setDateTime] = useState('');
  const [description,setDescription] = useState('');
  const [transactions,setTransactions] = useState([]);

  async function getTransaction(){
    const url = import.meta.env.VITE_API_URL + '/transactions';
    const response = await fetch(url);
    return await response.json();
  }

  useEffect(()=>{
    getTransaction().then(setTransactions)
  },[addNewTransaction])


  function addNewTransaction(e){
    e.preventDefault();
    const url = import.meta.env.VITE_API_URL + '/transaction';
    fetch(url, {
      method:'POST',
      headers: {'Content-type': 'application/json'},
      body: JSON.stringify({amount,description,dateTime})}
      ).then((res)=>{
      res.json().then((json)=>{
        setAmount('');
        setDescription('');
        setDateTime('');
        // console.log('result',json);
        // getTransaction().then(setTransactions);
      }).catch(()=>{[
        console.log("something went wrong")
      ]});
    });
  }
  let balance = 0;
  for(const transaction of transactions){
    balance = balance + transaction.amount;
  }
  balance = balance.toFixed(2);
  const fraction = balance.split('.')[1];
  balance = balance.split('.')[0];


  return (
    <main>
      <h1>Money Tracker</h1>
      <h1>{balance}.<span>{fraction}</span>
      </h1>
      <form onSubmit={addNewTransaction}>
        <div className='basic'>
          <input type="text" value={amount} 
          onChange={(e)=>setAmount(e.target.value)} placeholder='enter money'/>
          <input type="date" value={dateTime} 
          onChange={(e)=>setDateTime(e.target.value)} />
        </div>
        <div className='description'>
          <input type="text" placeholder='Description' value={description} 
          onChange={(e)=>setDescription(e.target.value)} />
        </div>
        <button>Add new Transaction</button>

      </form>



      <div className="transactions">
        {transactions.length > 0 && transactions.map(transaction =>(
          <div className="transaction">
            <div className="left">
              <div className="name">{transaction.description}</div>
              <div className="datetime">{transaction.dateTime}</div>

            </div>
            <div className="right">
              <div className={"price " +(transaction.amount < 0 ? "red" : "green")}>{transaction.amount}</div>
              
            </div>
          </div>
        ))}  
      </div>
    </main>
  )
}

export default App
