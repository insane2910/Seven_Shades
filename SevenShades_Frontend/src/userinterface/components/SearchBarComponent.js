import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
export default function SearchBarComponent(props)

{   const [text,setText]=useState('')
    const navigate=useNavigate()
    const handleSearch=()=>{
      if(text.trim().length>0)
        navigate('/productshome',{state:{pageview:'Search',products:{search:text.trim()}}})
    }
    return(
   <div style={{
    background: "#fff",
    borderRadius:10,
    width:'40%',
    marginLeft:'7%',
    height:35,
    display:'flex',
    alignItems:'center',
    justifyContent:'center'
  }}>
    
    
    <input type="text" value={text} onChange={(e)=>setText(e.target.value)} onKeyDown={(e)=>{if(e.key==='Enter')handleSearch()}} placeholder='Search Brands & Products Here....' style={{
   
        background: "#fff",
        borderRadius: 10,
        width:'90%',
        border:'none',
        outline: 'none',
        color: "#000",
        fontSize: "1rem",
        height: 33,
       
        
       
       
      }} />
      <SearchOutlinedIcon onClick={handleSearch} style={{color:'black',cursor:'pointer'}}/>
    </div>)
}
