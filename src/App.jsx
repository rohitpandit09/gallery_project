import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {
  const [userData, setUserData] = useState([])
  const [index, setIndex] = useState(1)

  async function getData(){
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=12`)
    console.log(response.data);
    setUserData(response.data);
    
  }

  useEffect(()=>{
    getData();
  },[index])

  return (
    <div className='h-screen w-fit bg-gray-900'>
      <h1 className='text-white text-5xl px-130 '>Gallery</h1>

      <div id='photosContainer' className='flex flex-wrap gap-15 p-10'>



        {/* ALL PHOTOS WILL APPEAR HERE */}

        {userData.map((elem,idx)=>{
          return (
          <div id={idx} className='h-40 w-30 text-white object-cover rounded '>
            <a href={elem.download_url}><img src={elem.download_url} alt='image not found' className='h-40 w-30 object-cover'></img></a>
            <h2>{elem.author}</h2>
          </div>
          )
        })}

        <div id='toggleButton' className='fixed gap-5 flex justify-center m-110 px-17 '>
        <button onClick={()=>{
          if(index>1){
            setIndex(index-1);
          }
        }} className='bg-amber-400 text-black p-2 rounded active:scale-80 cursor-pointer'>Prev</button>

        <button onClick={()=>{
          setIndex(index+1);
        }}  className='bg-amber-400 text-black p-2 rounded active:scale-80 cursor-pointer'>Next</button>

      </div>

    </div>
      
      
    </div>
  )
}

export default App
