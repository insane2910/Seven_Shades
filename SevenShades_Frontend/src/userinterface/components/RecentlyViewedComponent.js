import { useEffect,useState } from "react"
import ProductStripComponent from "./ProductStripComponent"

const KEY='SEVENSHADES_RECENT'
const readRecent=()=>{ try{ return JSON.parse(localStorage.getItem(KEY))||[] }catch(e){ return [] } }

// Remembers the last products the shopper opened (stored in this browser only).
export default function RecentlyViewedComponent({product})
{
    const [list,setList]=useState([])
    useEffect(function(){
        var recent=readRecent()
        var current=product?.productid
        if(current?.id)
        {
            var item={...current,brandid:product.brandid}
            var updated=[item,...recent.filter(r=>r.id!=item.id)].slice(0,10)
            try{ localStorage.setItem(KEY,JSON.stringify(updated)) }catch(e){}
            setList(updated.filter(r=>r.id!=item.id))
        }
        else setList(recent)
    },[product?.id])
    return <ProductStripComponent title="RECENTLY VIEWED" products={list}/>
}
