import { serverURL } from "../../services/FetchDjangoApiService"
import { useNavigate } from "react-router-dom"

// A titled row of product cards (image, brand, name) that open the product page.
export default function ProductStripComponent({title,products})
{
    const navigate=useNavigate()
    if(!products || products.length==0) return null
    return(<div style={{width:'100%'}}>
        <div style={{fontWeight:'bold',fontSize:18,letterSpacing:0.8,color:'#2d2d2d',marginBottom:16}}>{title}</div>
        <div style={{display:'flex',gap:16,overflowX:'auto',paddingBottom:8}}>
            {products.map(item=>
                <div key={item.id} onClick={()=>navigate('/productdetaildisplay',{state:{productid:item.id}})} style={{cursor:'pointer',flex:'0 0 170px'}}>
                    <img src={`${serverURL}${item.icon?.startsWith('/')?'':'/'}${item.icon}`} loading="lazy" alt={item.productname} style={{width:170,height:220,objectFit:'cover'}}/>
                    <div style={{fontSize:12,color:'#666',marginTop:6}}>{item.brandid?.brandname}</div>
                    <div style={{fontSize:14}}>{item.productname}</div>
                </div>)}
        </div>
    </div>)
}
