import { useState } from "react"

function Children() {
  const [num, setNum] = useState("")
  const [result, setResult] = useState(null)

  const handleClick = () => {
    let i = Number(num);

    let h = Math.floor(i / 100);
    let r = i % 100;
    let t = Math.floor(r / 10);
    let o = r % 10;

    let sum = h*h*h + t*t*t + o*o*o;
    if (i > 99 && i < 1000) {
       if (sum === i) {
      setResult("Armstrong Number")
    } else {
      setResult("Not an Armstrong Number")
    }
  }else{
    setResult("Invalid Number")
  }
    }
    const Clear = () => {
        setNum("")
        setResult("")
    }
    

  return (
    <div>
      <input
        type="number"
        placeholder="Enter a 3-digit number"
        value={num}
        onChange={(e) => setNum(e.target.value)}
      />

      <button onClick={handleClick}>Calculate</button>
      <button onClick={Clear}>clear</button>

      {result && <h3>{result}</h3>}
    </div>
  )
}
export default Children