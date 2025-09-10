import React ,{useRef,useState}from "react";
import './Stone.css'
let count=1;
const Stone=()=>{
    const data=["Stone","Paper","Scissors"];
    const btn=useRef(null);
    const [cl,setcl]=useState(0);
    const [you,setyou]=useState('None');
    const [comp,setcomp]=useState('None');
    const [res,setres]=useState("Choose your move");
    const [head,sethead]=useState("Start");
    const [selected,setselected]= useState(null);
    let ans;
    const click=(e)=>{
        sethead("Results");
        
        if(e.target.textContent==="Stone"){
            setselected("Stone");
        }
        else if(e.target.textContent==="Paper"){
            setselected("Paper");
        }
        else if(e.target.textContent==="Scissors"){
            setselected("Scissors");
        }
        
        setcl(1);
        setyou(e.target.textContent);
        let cp;
        if(count===1){
            setcomp(data[0]);
            cp=data[0];
            count=2;
        }
        else if(count===2){
            setcomp(data[1]);
            cp=data[1];
            count=3;
        }
        else if(count===3){
            setcomp(data[2]);
            cp=data[2];
            count=1;
        }
        if(e.target.textContent==="Scissors"&&cp==="Stone"){
            setres("You Loose");
        }
        else if(e.target.textContent==="Scissors"&&cp==="Paper"){
            setres("You Won");
        }
        else if(e.target.textContent==="Stone"&&cp==="Scissors"){
           setres("You Won");
        }
        else if(e.target.textContent==="Stone"&&cp==="Paper"){
            setres("You Loose");
        }
        else if(e.target.textContent==="Paper"&&cp==="Scissors"){
            setres("You Loose");
        }
        else if(e.target.textContent==="Paper"&&cp==="Stone"){
            setres("You Won");
        }
        else{
            setres("Draw");
        }
       


    }
    const reset=()=>{
        sethead("Start");
        setres("Choose your move");
        setcl(0);
        setyou("None");
        setcomp("None");
        setselected(null);
    }
        
    

    return (<div className="container">
        <div className="heading">Stone-Paper-Scissors in <span>React</span></div>
        <div className="choices">
            <div className="result">{head}</div>
            <div className="choose">
                <div className="user">You choosed:  <span>{you}</span></div>
                <div className="comp">Computer choosed: <span>{comp}</span></div>
            </div>
            <div className="initial">
               <p> {res}</p>
            </div>
        </div>
        
        <div className="buttons">
            <button className={selected==="Stone"?"change":"stone"}  onClick={cl===0?click:null}>Stone</button>
            <button className={selected==="Paper"?"change":"paper"}  onClick={cl===0?click:null}>Paper</button>
            <button className={selected==="Scissors"?"change":"Scissors"}  onClick={cl===0?click:null}>Scissors</button>

            
        </div>
        <button className="reset" onClick={reset}>Reset</button>
        
    </div>)
    
}
export default Stone;