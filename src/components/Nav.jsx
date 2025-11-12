import logo from "../assets/react.svg"   

const Nav = ({ChangeTheme }) => {
return (
<div className="nav">
   <img src={logo} alt="React Logo" />
  <h1>Todo-App</h1>
  <button onClick={()=>ChangeTheme()} className="border border-white bg-cyan-400 p-1 text-md font-bold text-white rounded-md hover:bg-cyan-700 cursor-pointer">SetTheme</button>
 
   </div> 
   )
    
}
export default Nav;