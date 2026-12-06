import { useEffect,useState } from "react"
import { postData } from "../../services/FetchDjangoApiService"
import ProductStripComponent from "./ProductStripComponent"

// Other products from the same subcategory as the one being viewed.
export default function YouMightAlsoLikeComponent({product})
{
    const [list,setList]=useState([])
    useEffect(function(){
        if(!product?.subcategoryid?.id) return
        postData('user_products_subcategory',{subcategoryid:product.subcategoryid.id})
          .then(result=>setList((result?.data||[]).filter(item=>item.id!=product.productid?.id)))
    },[product?.id])
    return <ProductStripComponent title="YOU MIGHT ALSO LIKE" products={list}/>
}
