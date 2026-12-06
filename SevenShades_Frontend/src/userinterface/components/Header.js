import * as React from "react";
import { useState,useEffect } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import {Button,Badge,Menu,MenuItem} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import { Divider,IconButton,Grid } from "@mui/material";
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import SearchBarComponent from "./SearchBarComponent";
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import DrawerComponent from "./DrawerComponent";
import { postData,getData, serverURL } from "../../services/FetchDjangoApiService";
import { useSelector,useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
export default function Header() {
  const theme = useTheme();
  var products=useSelector(state=>state.product)
  var cartCount=Object.values(products).reduce((sum,item)=>sum+(parseInt(item.qty)||0),0)
  var user=useSelector(state=>state.user)
  var userData=Object.values(user)[0]
  var navigate=useNavigate()
  var dispatch=useDispatch()
  const md_matches = useMediaQuery(theme.breakpoints.down('md'));
  const sm_matches = useMediaQuery(theme.breakpoints.down('sm'));
  const [open,setOpen]=useState(false)
  const [mainCategoryList,setMainCategoryList]=useState([])
  const [subCategoryList,setSubCategoryList]=useState([])
  const [brandList,setBrandList]=useState([])
  const [selectedMainCategory,setSelectedMainCategory]=useState('')
  const [selectedSubCategory,setSelectedSubCategory]=useState(null)
  const [statusSubMenu,setStatusSubMenu]=useState(false)
  const [userMenuAnchor,setUserMenuAnchor]=useState(null)

  const fetchAllBrands=async(sid)=>{
    var  result=await postData('user_brand_list_by_category',{maincategoryid:selectedMainCategory,subcategoryid:sid})
    setBrandList(result?.data||[])
  }

  const fetchAllSubCategory=async(id)=>{
       setSelectedMainCategory(id)
       var  result=await postData('user_subcategory_list_by_maincategoryid',{maincategoryid:id})
       setSubCategoryList(result?.data||[])
  }

  const fetchAllMainCategory=async()=>{
    var result=await getData('user_main_category_list')
    var list=result?.data||[]
    setMainCategoryList(list)
    if(list.length>0)
      fetchAllSubCategory(list[0].id)
  }

  useEffect(function(){
   fetchAllMainCategory()
  },[])

  const handleSubMenu=(item)=>{
    setSelectedSubCategory(item)
    fetchAllBrands(item.id)
    setStatusSubMenu(true)
  }

  const showProducts=(state)=>{
    setStatusSubMenu(false)
    navigate('/productshome',{state})
  }

  const showSubMenu=()=>{
    return(<div onMouseLeave={()=>setStatusSubMenu(false)} style={{padding:25,position:'absolute',zIndex:5,left:100,top:125, width:'60%',minHeight:200,background:'#ffff',boxShadow:'0 6px 16px rgba(0,0,0,0.15)'}}>
      <Grid container spacing={2}>
        <Grid item xs={4}>
          <div style={{fontWeight:'bold',color:'#95a5a6',letterSpacing:1}}>
       SHOP BY PRODUCT
            <Divider/>
            <div style={{display:'flex',flexDirection:'column'}}>
              {selectedSubCategory?<div onClick={()=>showProducts({pageview:'Subcategory',products:selectedSubCategory})} style={{padding:5,color:'#000',cursor:'pointer'}}>View all {selectedSubCategory.subcategoryname}</div>:null}
            </div>
          </div>

        </Grid>
        <Grid item xs={4}>
          <div style={{fontWeight:'bold',color:'#95a5a6',letterSpacing:1}}>
           SHOP BY BRAND
            <Divider/>
            <div style={{display:'flex',flexDirection:'column'}}>
            {showAllBrands()}
            </div>
          </div>

        </Grid>
        <Grid item xs={4}>
          <div style={{fontWeight:'bold',color:'#95a5a6',letterSpacing:1}}>
            SHOP BY CATEGORY
            <Divider/>
            <div style={{display:'flex',flexDirection:'column'}}>
              {mainCategoryList.filter(item=>item.id==selectedMainCategory).map(item=>
                <div key={item.id} onClick={()=>showProducts({pageview:'TwoComponent',products:item})} style={{padding:5,color:'#000',cursor:'pointer'}}>All {item.maincategoryname}</div>)}
            </div>
          </div>

        </Grid>
        </Grid>
    </div>)
  }

  const showAllBrands=()=>{
    if(brandList.length==0)
      return <div style={{padding:5,color:'#999',fontWeight:'normal'}}>No brands yet</div>
    return brandList.map((item)=>{
    return <div key={item.id} onClick={()=>showProducts({pageview:'Brand',products:item})} style={{padding:5,display:'flex',justifyContent:'space-between',cursor:'pointer'}}>
      <span><img src={`${serverURL}${item?.icon}`} style={{width:30,height:30,padding:2,objectFit:'contain'}}/></span>
      <span style={{color:'#000'}}>{item?.brandname}</span></div>

    })
  }

  const showAllSubCategory=()=>{
    return subCategoryList.map((item)=>{
    return <div key={item.id} onMouseOver={()=>handleSubMenu(item)} onClick={()=>showProducts({pageview:'Subcategory',products:item})} style={{marginRight:20,cursor:'pointer'}}>{item.subcategoryname}</div>

    })
  }

  const showAllMainCategory=()=>{
    return mainCategoryList.map((item)=>{
      return <Button
              key={item.id}
              style={{
                fontFamily: "Kanit",
                color: "#fff",
                fontWeight: "bold",
                fontSize: 18,
                background:selectedMainCategory==item.id?"#485460":"#2d2d2d"
              }}
              color="inherit"
              onMouseOver={()=>fetchAllSubCategory(item.id)}
              onClick={()=>showProducts({pageview:'TwoComponent',products:item})}
            >
              {item.maincategoryname}
            </Button>
    })
  }
  const handleDrawerOpen=()=>{
    setOpen(true)
  }
  const handleUserIcon=(event)=>{
    if(userData)
      setUserMenuAnchor(event.currentTarget)
    else
      navigate("/signindisplay")
  }
  const handleLogout=()=>{
    setUserMenuAnchor(null)
    dispatch({type:'LOGOUT_USER'})
    navigate('/home')
  }
  const handleGotoCartPage=()=>{
    navigate('/mybagdisplay')
  }
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar style={{ background: "#2d2d2d" }} position="static">
        <Toolbar>

         {sm_matches?<IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
            onClick={handleDrawerOpen}
          >
            <MenuIcon /></IconButton> :<div></div>}



          <Typography
            variant="h6"
            component="div"
            onClick={()=>navigate('/home')}
            style={{
              display: "flex",
              alignItems: "center",
              fontFamily: "League Gothic",
              fontSize: 36,
              letterSpacing: 1,
              cursor: "pointer",
            }}
          >
            SevenShades
          </Typography>
          {sm_matches?<div></div>:
          <div
            style={{
              display: "flex",
              alignItems: "center",
              minWidth: 250,
              justifyContent: "space-evenly",
            }}
          >
            {showAllMainCategory()}
          </div>}

          {md_matches?<div></div>:<SearchBarComponent />}
          <div style={{ marginLeft: "auto",width:150,display:'flex',alignItems:'center',justifyContent:'space-evenly' }} >
          <div onClick={handleUserIcon} style={{cursor:'pointer',display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center'}}>
          <PersonOutlineOutlinedIcon style={{fontSize:32}}/>
          <div style={{color:'#fff',fontSize:12}}>{userData?.firstname}</div>
          </div>
          <Menu anchorEl={userMenuAnchor} open={Boolean(userMenuAnchor)} onClose={()=>setUserMenuAnchor(null)}>
            <MenuItem disabled>{userData?.firstname} {userData?.lastname}</MenuItem>
            <MenuItem onClick={()=>{setUserMenuAnchor(null);navigate('/mybagdisplay')}}>My Bag</MenuItem>
            <MenuItem onClick={handleLogout}>Sign out</MenuItem>
          </Menu>
          <Badge badgeContent={cartCount} color="primary" style={{cursor:'pointer'}} onClick={handleGotoCartPage}>
          <ShoppingBagOutlinedIcon style={{fontSize:28}}/>
          </Badge>
          </div>
        </Toolbar>
      </AppBar>
      {md_matches?<div></div>:
      <AppBar style={{ background: "#485460"  }}  position="static">
        <Toolbar>
          <div   style={{display:'flex'}}>
              {showAllSubCategory()}
          </div>
        </Toolbar>
        </AppBar>}
      <DrawerComponent open={open} setOpen={setOpen}/>
      {statusSubMenu?showSubMenu():<div></div>}
    </Box>
  );
}
