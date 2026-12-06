import { serverURL } from "../../services/FetchDjangoApiService"
import {useComponentStyles} from "./ComponentCss"
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { createRef,useRef, useState, useEffect } from "react";
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { Grid } from "@mui/material";
import PlusMinusComponent from "./PlusMinusComponent";
import { useDispatch,useSelector } from "react-redux";
import Swal from "sweetalert2";
export default function ProductDetailComponent(props)
{   const [index,setIndex]=useState(0)
    const [size,setSize]=useState('')
    var dispatch=useDispatch()
    var cart=useSelector(state=>state.product)
    var productList=props.productList||[]
    var product=productList[index]||{}
    var items=(product?.icon||"").split(",").filter(item=>item)
    var sizes=(product?.size||"").split(",").map(item=>item.trim()).filter(item=>item)
    var cartItem=cart[product?.id]

    useEffect(function(){
        setIndex(0)
    },[props.productList])
    useEffect(function(){
        setSize(cartItem?.selectedsize||'')
    },[product?.id])

    const classes = useComponentStyles()
    
    const theme = useTheme();
    const md_matches = useMediaQuery(theme.breakpoints.down('md'));
    const sm_matches = useMediaQuery(theme.breakpoints.down('sm'));   
    const sldr2 = useRef();

    var settings = {
        dots:false,
        infinite:false,
        //autoplaySpeed:3000,
        slidesToShow:1,
        slidesToScroll: 1,
        arrows:false
        
      };
       const handleNext2 = () => {
           sldr2.current.slickNext();
       };
   
       const handlePrevious2 = () => {
           sldr2.current.slickPrev();
       };

 



 const showAllItems=()=>{
    return items?.map((item,i)=>{
        return <div key={item} onClick={()=>sldr2.current?.slickGoTo(i)} style={{ cursor:'pointer', display: 'flex', flexDirection: 'column', justifyContent: 'left', margin: '2px', flexWrap: 'wrap', maxWidth: '300px' }}>
        <div>
            <img src={`${serverURL}/static/${item}`} loading="lazy" style={{ width: 70, height: 90, objectFit:'cover' }}  />
        </div>
    </div>

    })
}

const showMainProduct=()=>{
    return items?.map((item)=>{
        return <div key={item} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', margin: '1%',  }}>
        <div>
            <img src={`${serverURL}/static/${item}`} loading="lazy" style={{ width:'90%', aspectRatio:'5/6', objectFit:'cover', marginLeft:20,marginRight:20 }}  />
        </div>
    </div>
    })

    
}

const handleChange=(v,product)=>{
if(v>=1 && sizes.length>1 && !size)
{
    Swal.fire({toast:true,position:'top-end',icon:'warning',title:'Please select a size',showConfirmButton:false,timer:1800})
    return false
}
if(v>product.qty)
{
    Swal.fire({toast:true,position:'top-end',icon:'info',title:`Only ${product.qty} left in stock`,showConfirmButton:false,timer:1800})
    return false
}
if(v>=1)
{
    dispatch({type:'ADD_PRODUCT',payload:[product.id,{...product,qty:v,stock:product.qty,selectedsize:size||sizes[0]||''}]})
}
else
{
    dispatch({type:'DELETE_PRODUCT',payload:[product.id]})
}
}

const showAllDetails=()=>{
   
        return <div style={{ display: 'flex', flexDirection: 'column', margin: '2px', flexWrap: 'wrap', maxWidth: '350px' }}>
        <div style={{color:'#2d2d2d',fontSize:'1.5vw',fontWeight:'bolder',letterSpacing:0.6}}>{product?.productid?.productname}</div>
        <div style={{color:'#2d2d2d',fontSize:'1vw',fontWeight:600,letterSpacing:0.6}}>{product?.productsubname}</div>
        <div style={{color:'#666',fontSize:14,marginTop:6}}>{product?.productsubdescription}</div>
            <div style={{color:'#666',fontWeight:'bold',marginTop:12,fontSize:18}}>{product?.offerprice>0?
            <div style={{width:150,display:'flex',justifyContent:'space-between'}} >
                <span><s>&#8377;{product?.price}</s></span> 
                <span style={{color:'#000'}}>&#8377;{product?.offerprice}</span></div>:<span style={{color:'#000'}}>&#8377;{product?.price}</span>}</div>
            {product?.offertype?<div style={{color:'#d01345',fontWeight:'bold',fontSize:14,marginTop:4}}>{product.offertype}</div>:null}
            {productList.length>1?<div style={{marginTop:12}}>
                <div style={{fontWeight:'bold',fontSize:16,letterSpacing:0.6}}>STYLE:</div>
                <select value={index} onChange={(e)=>setIndex(parseInt(e.target.value))} style={{ width: '200px',fontSize: '16px', border: '1px solid #ccc', borderRadius: '3px', padding: '5px 15px',marginTop:6}}>
                    {productList.map((item,i)=><option key={item.id} value={i}>{item.productsubname} - {item.color}</option>)}
                </select>
            </div>:null}
           
                   <div style={{display:'flex',flexWrap:'wrap'}}>
                    <div style={{fontWeight:'bold',marginTop:12,fontSize:16,letterSpacing:0.6}}>COLOUR:</div>
                    <div style={{marginLeft:5,marginTop:12,fontSize:16,letterSpacing:0.4}}>{product?.color}</div>
                    </div>
                    <div style={{display:'flex',flexWrap:'wrap'}}>
                    <div style={{fontWeight:'bold',marginTop:12,fontSize:16,letterSpacing:0.6,marginRight:10}}>SIZE:</div>
                    <div style={{display:'flex',flexWrap:'wrap'}}>
                    <img src={`${serverURL}/static/hanger.png`} loading="lazy" style={{width:15, height:15, objectFit: 'cover',marginTop:16 }}/>
                    <div style={{marginLeft:5,marginTop:18,fontSize:10,letterSpacing:0.4,color:'#2d2d2d'}}>Find your Fit Assistent size</div>
                    </div>
                    </div>
                    <div style={{fontSize:'20',marginTop:10,width:250}}>
                        <select value={size} onChange={(e)=>{setSize(e.target.value); if(cartItem) dispatch({type:'ADD_PRODUCT',payload:[product.id,{...cartItem,selectedsize:e.target.value}]})}} style={{ width: '200px',fontSize: '16px', border: '1px solid #ccc', borderRadius: '3px', padding: '5px 15px'}}>
                            <option value=''>Please select</option>
                            {sizes.map(item=><option key={item} value={item}>{item}</option>)}
                        </select>
                        {product?.qty<=5&&product?.qty>0?<div style={{color:'#d01345',fontSize:13,marginTop:4}}>Only {product.qty} left!</div>:null}
                        {product?.qty<=0?<div style={{color:'#d01345',fontSize:13,marginTop:4}}>Out of stock</div>:null}
                    </div>
                   <div style={{marginTop:'4%'}}>
                   <PlusMinusComponent value={cartItem?.qty||0} onChange={(v)=>handleChange(v,product)} />
                   </div> 
                <div style={{border: '1px solid #ccc',marginTop:16,paddingBlock:4,justifyContent:'column',paddingRight:10,paddingLeft:10}}>
                <div>
                    <div style={{display: 'flex', flexWrap:'wrap'}}>
                    <img src={`${serverURL}/static/deliverytruck.png`} loading="lazy" style={{width:25, height:25, objectFit: 'cover',marginTop:16 }} />
                    <div style={{marginTop:20,fontSize:14,letterSpacing:0.6,marginLeft:5,textAlign:'right'}}>Free delivery on qualifying orders.</div>
                    <div style={{ marginTop: 5,  letterSpacing: 0.6, marginLeft: 30, textAlign: 'right' }}>
                            <ul style={{ listStyleType: 'none', padding: 0 }}>
                            <div style={{display: 'flex', flexWrap:'wrap', margin: '2px'}}>
                                <li style={{ textDecoration: 'underline',fontSize: 12 }}>View our Delivery & Returns Policy</li>
                                <img src={`${serverURL}/static/squareicon.png`} loading="lazy" style={{width:20, height:20,marginTop:2}}/>
                                </div>
                            </ul>
                            </div>
                                
                </div>
                </div>
            </div>
            <div style={{border: '1px solid #ccc',paddingBlock:4,justifyContent:'column',paddingRight:10,paddingLeft:10}}>

<div style={{ marginTop: 0, fontSize: 10, letterSpacing: 0.6, marginLeft: 5, textAlign: 'left' }}>
            <ul style={{ listStyleType: 'none', padding: 0 }}>
                <li style={{ textDecoration: 'underline' }}>This product has shipping restrictions.</li>
            </ul>
        
</div>

</div>


<div>
    <ul style={{ listStyleType: 'none' }}>
        <li>
            <div>
                <button className={classes.customButton}>Product Details</button>
            </div>
        </li>
        <li>
            <button className={classes.customButton}>Brand</button>
        </li>
        <li>
            <button className={classes.customButton}>Size & Fit</button>
        </li>
        <li>
            <button className={classes.customButton}>Look After Me</button>
        </li>
        <li>
            <button className={classes.customButton}>About Me</button>
        </li>
</ul>                
                </div>
                <div style={{ marginTop: 0, fontSize: 10, letterSpacing: 0.6, marginLeft: 5, textAlign: 'left' }}>
            <ul style={{ listStyleType: 'none', padding: 0 }}>
                <div style={{display: 'flex', flexWrap:'wrap', margin: '2px'}}>
                <li style={{ textDecoration: 'underline',marginTop:2,fontSize:12 }}>Report a legal concern</li>
                <img src={`${serverURL}/static/squareicon.png`} loading="lazy" style={{width:20, height:20,marginTop:3 ,marginLeft:-1}}/>
                </div>
            </ul>
        
</div>
                </div>


    
}



    if(productList.length==0)
        return <div style={{padding:40,color:'#666',fontSize:18}}>{props.loading?'Loading...':'This product has no sizes/styles available yet.'}</div>

    return(<div style={{width:'100%',justifyContent: 'center',maxWidth:1200}}>
        <Grid container spacing={0.1} style={{ width: '100%' }}>
            <Grid item xs={12}>
                
    <div style={{display: 'flex', flexWrap:'wrap', margin: '2px',justifyContent: 'center'}}>
    <Grid item xs={2}>
            <div style={{display: 'flex', flexDirection: 'column', justifyContent: 'left', margin: '2px',marginLeft:-10}} >
                {showAllItems()}
            </div>
            </Grid>
        <Grid item xs={6}>
            <div style={{ width: '90%', position: 'relative',maxwidth:100 }}>
                    <div style={{ cursor: 'pointer', position: 'absolute', left: '2%', top: '45%', zIndex: 3 }} onClick={handlePrevious2}><ArrowBackIosIcon style={{ color: 'grey', fontSize: '2vw' }} /></div>
                    <Slider ref={sldr2} {...settings}>
{showMainProduct()}            
</Slider>
                    <div style={{ cursor: 'pointer', position: 'absolute', right: '10%', top: '45%', zIndex: 3 }} onClick={handleNext2}><ArrowForwardIosIcon style={{ color: 'grey', fontSize: '2vw' }} /></div>
                </div>
                </Grid>
                <Grid item xs={4}>
        <div style={{display: 'flex', flexDirection: 'column', justifyContent: 'right', margin: '2px'}}>
            {showAllDetails()}
        </div>
        </Grid>
    </div>
    </Grid>
    </Grid>
    
    </div>
    )
}