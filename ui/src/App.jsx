import { use, useEffect, useState } from "react";
import { io } from "socket.io-client";
import axios from "axios"
const socket = io("http://localhost:5000"); // ✅ create once

function App() {
  const [count, setCount] = useState([]);
  const [inp, setinp] = useState("")
  const [id, setid] = useState("")
  const userid = "user1"; // your unique ID for this tab/user

  useEffect(() => {
    socket.on("notification", (data) => {
      setCount((prev) => [...prev, data]);
      // setid((prev) => [...prev.sender, data.sender]);
      setid(localStorage.getItem("useid"))
    });

    return () => {
      socket.off("notification");
    };
  }, []); 
  
  const send = async () => {
    if (!inp) {
      return alert("required to input")
    }
    const userId = Math.random().toString(36).substring(2, 10);
    localStorage.setItem("useid", userid)
    const info = {
      inp,
      sender: userId

    }
    try {
      const res = await axios.post("http://localhost:5000/socket/checkapi", { info })
      return userId
    }
    catch (err) {
      if (err.message == 'Network Error') {
        return alert(err.message)
      }
    }

  }
 console.log(id,'id')

  return (
    <>
      <h1>Socket Data</h1>




      {/* char */}
      <input type="text" onChange={(e) => setinp(e.target.value)} />
      <button onClick={send} disabled={!inp} >Send</button>
      <div>


        {/* {JSON.stringify({ ...count }, 2, null)} */}

        {count.map((inputdata, idx) => (
          <div key={idx}>

            {inputdata.inp} -{inputdata.sender != id ? "my" : "user2"}
          </div>
        ))}
      </div >

    </>
  );
}

export default App;
