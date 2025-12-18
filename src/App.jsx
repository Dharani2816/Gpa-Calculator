import { useState } from 'react'
import './App.css'

function App() {
 const [subjs,setSubjs] = useState([{credit:null,grade:10}]);

 const [gpa,setGpa] = useState(null);
  function addSubj(){
          setSubjs((prev) => [...prev,{credit:0,grade:10}])
      }

      function deleteSubj(index){
        const newSubjs = subjs.filter((_,i) => i !== index);
        setSubjs(newSubjs);
      }

      function updateCredit(index,value){
        const newSubjs = [...subjs];
        newSubjs[index].credit = (Number)(value);
        setSubjs(newSubjs);
      }

      function updateGrade(index,value){
        const newSubjs = [...subjs];
        newSubjs[index].grade =(Number)(value)
        setSubjs(newSubjs)
      }

      function calculateGPA(){
        let a = 0,b=0;
        subjs.forEach((item)=>{
          a += item.credit * item.grade;
          b += item.credit;
      })
      const gpa = (a/b).toFixed(2);
      setGpa(gpa);
      }
  return (
    <>
      <div className="full-container  container">
          <h1 className='fs-1 mt-2 text-uppercase fw-bolder h1 text-center'>GPA Calculator</h1>
      <div className="container w-100  p-3 ">
        {
          subjs.map((item,index) => ( 
          <div key={index} className='row p-3 mb-2 w-100 w-md-75 bg-danger-subtle text-center rounded'>
           <div className='col-12 col-md-6 mb-2'>
            <input type="number" className='form-control' placeholder="Enter the credits..." value={item.credit?item.credit:""} onChange={(e) => updateCredit(index,e.target.value)}></input>
            </div>
       <div className='col-12 col-md-4 mb-2'> 
        <select className='form-select w-100 mb-2' value={item.grade} onChange={(e) => updateGrade(index,e.target.value)}>
           <option value={10}>S</option>
           <option value={9}>A+</option>
          <option value={8}>A</option>
          <option value={7}>B+</option>
          <option value={6}>B</option>
          <option value={5}>C</option>
          <option value={0}>U</option>
        </select>
        </div>
        <div className='col-12 col-md-2 mb-1'>
          <button className="btn btn-danger rounded-pill text-center w-100 mb-2"onClick={()=>deleteSubj(index)}><i className='bi bi-trash-fill me-2'></i></button>
          </div>
        </div>
        ))}
        </div>
        <div className='text-center'>
        <button className="btn btn-primary rounded mb-1 me-2"onClick={addSubj}><i className='bi bi-plus-lg me-1'></i>Add Subject</button>
        <button className="btn btn-success rounded mb-1"onClick={calculateGPA}>Calculate GPA</button>
      </div>
        {
          gpa && (
            <div className=' mt-2 mb-2 text-center'>
              <h3 className='h2'>Your Gpa is {gpa}</h3>
            </div>
          )
        }
        </div>
    </>
  )
}

export default App
