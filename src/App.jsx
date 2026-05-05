import { useState } from "react";
import "./App.css";
import Card from "./components/Card";
import { useEffect } from "react";

function App() {
  const [count, setCount] = useState(1);
  const [qData, setQData] = useState([]);
  useEffect(() => {
    async function fetchData() {
      const url = `https://api.freeapi.app/api/v1/public/quotes?page=${count}&limit=10`;
      const options = {
        method: "GET",
        headers: { accept: "application/json" },
      };

      try {
        const response = await fetch(url, options);
        const data = await response.json();

        setQData(data.data.data);
      } catch (error) {
        console.error(error);
      }
    }
    fetchData();
  }, [count]);

  return (
    <>
      <h3>Quote Book</h3>
      {qData.length == 0 ? (
        <h3>Loading...</h3>
      ) : (
        <Card data={qData} state={setCount} value={count} />
      )}
    </>
  );
}

export default App;
