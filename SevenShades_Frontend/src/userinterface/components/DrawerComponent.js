import { Drawer } from "@mui/material";
import { useState,useEffect } from "react";
import {List,ListItemButton,ListItemIcon,ListItemText} from "@mui/material"
import {serverURL,getData} from "../../services/FetchDjangoApiService"
import { useNavigate } from "react-router-dom"
import { PrintSharp } from "@mui/icons-material";
export default function DrawerComponent(props)
{   const [categoryList,setCategoryList]=useState([])
    const navigate=useNavigate()
    const fetchAllCategory=async()=>{
        var result=await getData('user_main_category_list')
        setCategoryList(result?.data||[])

    }

    const toggleDrawer = (newOpen) => () => {
        props.setOpen(newOpen)
      };
     useEffect(function(){
      fetchAllCategory()
    },[])
    
    const showContent=()=>{
        return categoryList?.map((item)=>{
          return(<ListItemButton key={item.id} onClick={()=>{props.setOpen(false);navigate('/productshome',{state:{pageview:'TwoComponent',products:item}})}}>
            <ListItemText primary={<div style={{fontSize:20,letterSpacing:1,textAlign:'start'}}>{item.maincategoryname}</div>}></ListItemText>
            <ListItemIcon>
            
            <div><img src={`${serverURL}${item.icon}`} style={{width:60,height:60,borderRadius:10}}/></div>
           
            </ListItemIcon>
           
            </ListItemButton>
            )

        })

        
    }
    return(<div>
        <Drawer open={props.open} onClose={toggleDrawer(false)}>
         <List   style={{ width:250, bgcolor: 'background.paper' }}
      component="nav">
         {showContent()}
         <ListItemButton onClick={()=>{props.setOpen(false);navigate('/mybagdisplay')}}>
            <ListItemText primary={<div style={{fontSize:20,letterSpacing:1,textAlign:'start'}}>My Bag</div>}></ListItemText>
            <ListItemIcon>
            
            <div><img src={`${serverURL}/static/orders.png`} style={{width:60,height:60,borderRadius:10}}/></div>
           
            </ListItemIcon>
           
            </ListItemButton>
            <ListItemButton onClick={()=>{props.setOpen(false);navigate('/signindisplay')}}>
            <ListItemText primary={<div style={{fontSize:20,letterSpacing:1,textAlign:'start'}}>Profile</div>}></ListItemText>
            <ListItemIcon>
            
            <div><img src={`${serverURL}/static/profile.webp`} style={{width:60,height:60,borderRadius:10}}/></div>
           
            </ListItemIcon>
           
            </ListItemButton>
         </List>
        </Drawer>

    </div>)
}