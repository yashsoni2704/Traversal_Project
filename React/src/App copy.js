import React,{useState} from 'react';
function App() {
  const [price,setPrice] = useState();
  const [discountRs,setDiscountRs] = useState();
  const [discountPercent,setDiscountPercent] = useState();
  function perceng(){
        const n1 = document.getElementById("t1").value;

  const n3 = document.getElementById("t3").value;
  let perc = n3 * 100/n1;
  setDiscountPercent(perc);
  setDiscountRs(n1-perc);

  setPrice(n1);
  }
  function calc(){
    const n1 = document.getElementById("t1").value;
    const n2 = document.getElementById("t2").value;
    const final_amt = parseInt(n1)-parseInt(n2);
    setPrice(final_amt);
    setDiscountRs(n2);
  };
  return (
    <>
    <h1>Discount Calculator</h1>
    Product price<input type="number" id="t1" name="t1"/><br/><br/>
    Discount in ₹ <input type="number" id="t2" name="t2"/><br/><br/>
    Discount in % <input type="number" id="t3" name="t3"/><br/><br/>
    <button onClick={calc}>Price</button><br/><br/>
    <button onClick={perceng}>Percentage</button><br/><br/>
    <br/><br/>
    <h1>Final Price:{price}</h1>
    <h1>Discount Price:{discountRs}</h1>
    <h1>Discount Percentage:{discountPercent}</h1>
    </>
  );
}

export default App;