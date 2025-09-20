import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

const ByIdUser = () => {

    const { todo } = useSelector((state) => state.counter)
const dispatch = useDispatch()



useEffect(() => {
dispatch(GetData())
}, [dispatch])
  return (
    <div>


        
   <div className='flex justify-around gap-[50px] flex-wrap mt-[20px]'> 
     {todo?.map((e:any) => (
        <div className='w-[300px] h-[400px] rounded-2xl shadow-2xl bg-gray-100' key={e.id}>
          <h1 className='text-center pt-[10px]'><b>ID: </b>{e.id}</h1>

          {e.images.map((img) => (
              <img className='w-[100px] h-[100px] ml-[100px] mt-[20px] rounded-[50%]'
                key={img.id}
                src={`http://37.27.29.18:8001/images/${img.imageName}`}
                alt={img.imageName}
               
              />
            ))}

            <h1 className='text-center mt-[20px] font-bold text-[20px]'>{e.name}</h1>
            <h1 className='text-center text-gray-600'>{e.description}</h1>



            <div className='flex flex-col gap-[10px] items-center mt-[20px]'>
           <Button className='w-[200px]' onClick={() => dispatch(DeleteTodo(e.id))} variant="outlined" color="error"> delete </Button>
           <Button sx={{border:'1px solid green', color:'green'}} className='w-[200px]' variant="outlined" color="error"> edit </Button>
           <Button sx={{border:'1px solid gray', color:'gray'}} onClick={toggleDrawer(true)} className='w-[200px]' variant="outlined" color="error"> info </Button>

            </div>
        </div>









    ))}
   </div>
    
    </div>
  )
}

export default ByIdUser