// eslint-disable-next-line no-unused-vars
import { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";

const Github = () => {
//   const [data, setData] = useState([]);

//   useEffect(() => {
//     fetch("https://api.github.com/users/renukagour")
//       .then((res) => res.json())
//       .then((data) => {
//         setData(data);
//         console.log(data);
//       });
//   }, []);

const data=useLoaderData()
  return (
    <div className="bg-gray-700 text-white text-center m-4 p-4 text-3xl">
      Github Followers:{data.followers}
      <img className="" src={data.avatar_url} alt="Git Picture" width={200}/>
    </div>
  );
};

export default Github;

// eslint-disable-next-line react-refresh/only-export-components
export const githubInfoLoader=async()=>{
   const res=await fetch("https://api.github.com/users/renukagour")
   return res.json();
}
