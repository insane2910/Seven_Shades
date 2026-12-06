import { useEffect,useState } from "react"
import { postData } from "../../services/FetchDjangoApiService"
import ProductStripComponent from "./ProductStripComponent"

// Products from other subcategories of the same main category (e.g. shoes to go with jeans).
export default function StyleItWithComponent({product})
{
    const [list,setList]=useState([])
    useEffect(function(){
        if(!product?.maincategoryid?.id) return
        postData('user_products_maincategory',{maincategoryid:product.maincategoryid.id})
          .then(result=>setList((result?.data||[]).filter(item=>item.subcategoryid?.id!=product.subcategoryid?.id).slice(0,8)))
    },[product?.id])
    return <ProductStripComponent title="STYLE IT WITH" products={list}/>
}
