import { serverURL } from "../../services/FetchDjangoApiService";
import { useComponentStyles } from "./ComponentCss";
import { Grid,Divider } from "@mui/material";
import PlusMinusComponent from "./PlusMinusComponent";
import { useDispatch,useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
export default function MyBag(props) {
  const classes = useComponentStyles();
  const user=useSelector(state=>state.user)
  const userData=Object.values(user)
  var dispatch=useDispatch()
  const navigate=useNavigate()
  const items = props?.data
  var totalamount=items?.reduce((item1,item2)=>{
    var amt=item1+(item2.price*item2.qty)
    return(amt)
  },0)

  var actualamount=items?.reduce((item1,item2)=>{
    var amt=item1+(item2.offerprice>0?(item2.offerprice*item2.qty):(item2.price*item2.qty))
    return(amt)
  },0)

  var saveamount=totalamount-actualamount

  const payitems = [
    { id: '1', icon: 'f21.png' },
    { id: '2', icon: 'f22.png' },
    { id: '3', icon: 'f23.png' },
    { id: '4', icon: 'f24.png' },
    { id: '5', icon: 'f25.png' }
  ];

  const handleChange=(v,product)=>{
    var stock=product.stock??999
    if(v>stock)
    {
        Swal.fire({toast:true,position:'top-end',icon:'info',title:`Only ${stock} left in stock`,showConfirmButton:false,timer:1800})
        return false
    }
    if(v>=1)
    {
        dispatch({type:'ADD_PRODUCT',payload:[product.id,{...product,qty:v}]})
    }
    else
    {
        dispatch({type:'DELETE_PRODUCT',payload:[product.id]})
    }
    }
  const showAllItems = () => {
    if(!items || items.length==0)
      return <div style={{padding:30,textAlign:'center'}}>
        <div style={{fontSize:20,fontWeight:'bold'}}>Your bag is empty</div>
        <button onClick={()=>navigate('/home')} style={{marginTop:16,background:'#000',color:'#fff',padding:'10px 30px',border:'none',fontWeight:'bold',cursor:'pointer'}}>CONTINUE SHOPPING</button>
      </div>
    return items.map((item) => (
      <div className="cart_container" key={item.id}>
        <Grid container spacing={2}>
          <Grid item xs={3}> 
          
            <div className="cart_item" style={{ justifyContent: 'center' ,alignItems:'center' }}>
              <img onClick={()=>navigate('/productdetaildisplay',{state:{productid:item.productid?.id}})} src={item.icon?`${serverURL}/static/${item.icon.split(',')[0]}`:`${serverURL}${item.productid?.icon}`} alt={item?.productid?.productname} loading="lazy" style={{ width: '80%', aspectRatio:'5/6', objectFit:'cover', cursor:'pointer' }} />
            </div>
          </Grid>
          <Grid item xs={9}>
            <div className="item-details" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignContent: 'center', alignItems: 'left' }}>
              <div>
              <div style={{color:'#2d2d2d',fontSize:'1vw',fontWeight:'bolder',letterSpacing:0.6}}>{item?.productid?.productname}</div>
        <div style={{color:'#2d2d2d',fontSize:'.8vw',fontWeight:600,letterSpacing:0.6}}>{item?.productsubname}</div>
    
    
        <div style={{color:'#666',fontWeight:'bold',marginTop:12,fontSize:14}}>
          {item?.offerprice>0?
            <div style={{width:'90%',display:'flex',justifyContent:'space-evenly'}} >
               
                <span style={{color:'#000'}}>&#8377;{item?.offerprice}</span>
                <span><s>&#8377;{item?.price}</s></span> 
                <span style={{color:'#000'}}>&#8377;{item?.offerprice*item.qty}</span>
                </div>
                :
                <div style={{width:'90%',display:'flex',justifyContent:'space-between'}} >
                <span>&#8377;{item?.price}</span>
                <span style={{color:'#000'}}>&#8377;{item?.price*item.qty}</span>

               </div> 
                
                
                }</div>

              </div>
              <div style={{ display: 'flex', alignItems:'left',marginTop:'2%'}}>
              <div style={{ display: 'flex', justifyContent: 'space-evenly' }}>
                <div style={{ fontSize: '1vw', justifyContent: 'center' }}>{item?.color}</div>
                <div style={{ borderLeft: '1px solid #ececec', height: 20, margin: 10, alignItems: 'center' }}></div>
                <div style={{ fontSize: '1vw' }}>
  <select value={item.selectedsize||''} onChange={(e)=>dispatch({type:'ADD_PRODUCT',payload:[item.id,{...item,selectedsize:e.target.value}]})} style={{ width: 'auto', border: 'none', fontSize: '1vw', borderRadius: '3px', padding: '5%', height: 'auto' }}>
    {(item.size||'').split(',').map(sz=>sz.trim()).filter(sz=>sz).map(sz=><option key={sz} value={sz}>Size: {sz}</option>)}
  </select>
</div>


                
                <div style={{marginTop:'7%'}}>
                   <PlusMinusComponent value={item.qty} onChange={(v)=>handleChange(v,item)} />
                   </div> 


              </div>
              </div>
              
            </div>
            
          </Grid>
        </Grid>
        <div style={{ borderLeft: '10px solid #ececec', width: '90%', margin: 10, alignItems: 'center' }}></div>
      </div>
      
    ));
  };
 const handleCheckUser=()=>{
if(!items || items.length==0)
{return}
if(userData?.length>0)
{navigate('/displaycheckout')}
else
{
  navigate('/signindisplay')
}
 }
  const showTotal = () => {
    return (
      <div style={{justifyContent:'center',flexDirection: 'column',alignItems:'center',margin:'5%'}}>
        <div style={{}}>
          <div style={{fontWeight:1000}}>TOTAL</div>
          <hr style={{ width: '100%', borderTop: '1px solid #ececec', margin: '20px 0' }} />
          <div style={{ display: 'flex', flexDirection:'column', marginTop: '5%' }}>
 
  <div style={{display:'flex',flexDirection:'row'}}>
  <div style={{ fontWeight: 'bold', flex: '1', textAlign: 'left' }}>Total Amount:</div>
  <div style={{ flex: '1', textAlign: 'right' }}>&#8377;{totalamount}</div>
  </div>
 
  <div style={{display:'flex',flexDirection:'row',marginTop:5}}>
  <div style={{ fontWeight: 'bold', flex: '1', textAlign: 'left' }}>Amount to Pay:</div>
  <div style={{ flex: '1', textAlign: 'right' }}>&#8377;{actualamount}</div>
  </div>
  <div style={{display:'flex',flexDirection:'row',marginTop:5}}>
  <div style={{ fontWeight: 'bold', flex: '1', textAlign: 'left' }}>You Save:</div>
  <div style={{ flex: '1', textAlign: 'right' }}>&#8377;{saveamount}</div>

    </div>
  
   <div style={{display:'flex',flexDirection:'row',marginTop:5}}>
  <div style={{ fontWeight: 'bold', flex: '1', textAlign: 'left' }}>Delivery:</div>
  <div style={{ flex: '1', textAlign: 'right' }}>&#8377;{0}</div>
   </div>
   <hr style={{ width: '100%', borderTop: '1px solid #2d2d2d', margin: '10px 0' }} />
   <div style={{display:'flex',flexDirection:'row',marginTop:5}}>
  <div style={{ fontWeight: 'bold', flex: '1', textAlign: 'left' }}>Net Amount:</div>
  <div style={{ flex: '1', textAlign: 'right' }}>&#8377;{actualamount}</div>
   </div>
</div>          
<hr style={{ width: '100%', borderTop: '1px solid #2d2d2d', margin: '10px 0' }} />

        </div>
        <button style={{backgroundColor:'#018849',color:'white',fontWeight:'bold',fontSize:20,marginTop:16,paddingBlock:4,justifyContent:'space-evenly',paddingRight:10,paddingLeft:10,width:'100%',borderBlockColor:'#018849'}} onClick={handleCheckUser}>CHECKOUT</button>

        <div >
        <div style={{fontWeight:'bold',marginTop:'5%'}}>WE ACCEPT:</div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            {showAllPayItems()}
          </div>
        </div>
        <div style={{fontSize:'0.8vw',justifyContent:'center',alignItems:'center',marginTop:'5%'}}>Got a discount code? Add it in the next step.</div>
      </div>
    );
  };

  const showAllPayItems = () => {
    return payitems.map((item) => (
      <div key={item.id} style={{ width: '30px', height: '20px', marginBottom: 1, backgroundColor: '#f2f2f2', margin: 5 }}>
        <img src={`${serverURL}/static/${item.icon}`} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
    ));
  };

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center',marginLeft:'20%',marginRight:'20%' }}>
      <Grid container spacing={2} style={{ width: '100%' }}>
        <Grid item xs={8}>
          <div style={{ marginTop: 10, marginBottom: 10, backgroundColor: 'white', width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' ,marginBottom:2,padding:'0.8%'}}>
            <div style={{ fontWeight: 'bold', fontSize: '2vw',marginLeft:'5%' }}>MY BAG</div>
            <div style={{ fontSize: '1vw',marginRight:'5%' }}>Items are reserved for 60 minutes</div>
          </div>
          <div style={{ backgroundColor: 'white', width: '100%',marginTop:'2%' ,padding:'0.8%'}}>
            {showAllItems()}
          </div>
          <div style={{ marginTop:'2%', marginBottom: 10, backgroundColor: 'white', width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' ,marginBottom:2,padding:'0.8%'}}>
          <div style={{ display: 'flex', flexDirection: 'column', padding: '3%' }}>
  <div style={{ display: 'flex', alignItems: 'center' ,marginTop: 10, marginBottom: 10,}}>
    <img src={`${serverURL}/static/deliverytruck.png`} loading="lazy" style={{ width: 25, height: 25, objectFit: 'cover', marginTop: '2%' }} />
    <div style={{ marginLeft: '5%', fontWeight: 'bold', fontSize: '1.1vw' }}>FREE * STANDARD DELIVERY.</div>
  </div>
  <div style={{ marginLeft: '14%', fontSize: '0.8vw', marginBottom: '2%' }}>Faster delivery options available to most countries.</div>
  <div style={{ marginLeft: '14%', marginTop:5, fontSize: '0.8vw' }}>
    <ul style={{ listStyleType: 'none', padding: 0 }}>
      <li style={{ textDecoration: 'underline', fontSize: '0.8vw' }}>More info</li>
    </ul>
  </div>
</div>
          </div>
        </Grid>
        <Grid item xs={4}>
          <div style={{ backgroundColor: 'white', width: '100%',padding:'5%',marginTop:'5%' }}>
            {showTotal()}
          </div>
        </Grid>
      </Grid>
    </div>
  );
}
