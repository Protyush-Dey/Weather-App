import { useEffect, useState } from "react";
import "./App.css";
import Display from "./Display";
import { toast, Toaster } from "react-hot-toast";
function App() {
  const [input, setInput] = useState("");
  const [city, setCity] = useState("Jodhpur");
  const [data, setData] = useState({});
  const [submit, setSubmit] = useState(true);
  const [location, setLocation] = useState({});
  let url = `https://api.openweathermap.org/data/2.5/weather?&units=metric&q=${city}&appid=dcdc49f2091cf31e219425d9bfd11a4b`;
  // useEffect(()=>{
  //   navigator.geolocation.getCurrentPosition(
  //         (position) => {
  //           setLocation({
  //             latitude: position.coords.latitude,
  //             longitude: position.coords.longitude,
  //           });
  //         },
  //         (err) => {
  //           console.log(err.message);
  //         }
  //       );
  //   console.log(location);
  // }
  // ,[])
  const weatherSearch = async () => {
    let res = await fetch(url);
    if (!res.ok) {
      toast.error("Write City Name Correctly");
      return;
    }

    res = await res.json();
    setData(res);
  };
  const handleSubmit = (e) => {
    setCity(input);
    e.preventDefault();
    setSubmit(!submit);
  };

  useEffect(() => {
    weatherSearch();
    setInput("");
  }, [submit]);
  return (
    <>
      <div>
        <Toaster position="top-center" reverseOrder={false} />
      </div>
      <div className="w-[500px] shadow-card mx-auto rounded-[30px] p-[20px] flex flex-col justify-center items-center my-[80px]">
        <form
          className="p-[5px] w-[90%] flex justify-between "
          onSubmit={handleSubmit}
          id="input"
        >
          <input
            className="border-1 outline-none rounded-[5px] p-[5px] w-[90%]"
            type="text"
            placeholder="Enter City Name"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button className="cursor-pointer text-[15px] border-[1.5px] w-[35px] h-[35px] rounded-[50%] hover:text-white hover:bg-black transition .3s">
            <i className="fa-solid fa-magnifying-glass"></i>
          </button>
        </form>
        <Display data={data} />
      </div>
    </>
  );
}

export default App;
