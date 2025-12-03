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
      <div className="gpa-container">
          <h1>GPA Calculator</h1>
      <div className="gpa-input">
        {
          subjs.map((item,index) => ( 
          <div key={index}>
            <input type="number" placeholder="Enter the credits..." value={item.credit?item.credit:""} onChange={(e) => updateCredit(index,e.target.value)}></input>
        <select id="" name="" value={item.grade} onChange={(e) => updateGrade(index,e.target.value)}>
           <option value={10}>S</option>
           <option value={9}>A+</option>
          <option value={8}>A</option>
          <option value={7}>B+</option>
          <option value={6}>B</option>
          <option value={5}>C</option>
          <option value={0}>U</option>
        </select>
        <button className="dbtn"onClick={()=>deleteSubj(index)}>Delete</button>
        </div>
        ))}
        </div>
        {console.log(subjs)}
      <button className="btn"onClick={addSubj}>Add Subject</button>
      <button className="btn"onClick={calculateGPA}>Calculate GPA</button>
        {
          gpa && (
            <div>
              <h3>Your Gpa is {gpa}</h3>
            </div>
          )
        }
        </div>
    </>
  )
}

export default App
