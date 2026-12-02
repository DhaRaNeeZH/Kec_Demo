
import { useState, useEffect } from "react";
import axios from "axios";

const Props = () => {

    // // State management
    // const [number, setNumber] = useState(0);
    // const [user, setUser] = useState([]);

    // // Increment
    // const btnClick_add = () => {
    //     setNumber(number + 1);
    // };

    // // Decrement
    // const btnClick_sub = () => {
    //     if (number > 0) {
    //         setNumber(number - 1);
    //     }
    // };

    // // Reset
    // const btnClick_reset = () => {
    //     setNumber(0);
    // };

    // // API fetching
    // const fetchData = () => {
    //     axios.get("https://jsonplaceholder.typicode.com/users")
    //         .then((res) => {
    //             setUser(res.data);
    //         })
    //         .catch((err) => {
    //             console.log(err);
    //         });
    // };

    // // useEffect
    // useEffect(() => {
    //     fetchData();
    // }, []);

    // return (
    //     <div>

    //         <div style={{
    //             height: "300px",
    //             width: "400px",
    //             textAlign: "center",
    //             margin: "auto"
    //         }}>

    //             <h1>The Number: {number}</h1>

    //             <button onClick={btnClick_add}>+</button>

    //             <button onClick={btnClick_reset}>Reset</button>

    //             <button onClick={btnClick_sub}>-</button>

    //         </div>

    //         {user.length > 0 ? (

    //             <div>
    //                 {user.map((e) => {
    //                     return (
    //                         <div key={e.id}>
    //                             <h1>Name: {e.name}</h1>
    //                             <p>Username: {e.username}</p>
    //                             <p>Email: {e.email}</p>
    //                         </div>
    //                     );
    //                 })}
    //             </div>

    //         ) : (
    //             <h1>No data available</h1>
    //         )}

        // </div>
    // );
};

export default Props;
