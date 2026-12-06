import Header from "../components/Header"
import Footer from "../components/Footer"
import Bottom from "../components/Bottom"
import SubSubcategoryComponent from '../components/SubSubcategoryComponent'
import { useLocation } from "react-router-dom"
import { postData } from "../../services/FetchDjangoApiService"
import { useEffect,useState } from "react"

// pageview tells us how the user got here and which API lists the products
const VIEWS={
    TwoComponent:{api:'user_products_maincategory',body:(p)=>({maincategoryid:p.id}),title:(p)=>p.maincategoryname},
    Subcategory:{api:'user_products_subcategory',body:(p)=>({subcategoryid:p.id}),title:(p)=>p.subcategoryname},
    Brand:{api:'user_products_brand',body:(p)=>({brandid:p.id}),title:(p)=>p.brandname},
    Search:{api:'user_product_search',body:(p)=>({search:p.search}),title:(p)=>`"${p.search}"`},
}

export default function ProductsHome(props)
{   var location=useLocation()
    const [productList,setProductList]=useState([])
    const [loading,setLoading]=useState(true)
    var pageview=location.state?.pageview||'TwoComponent'
    var products=location.state?.products
    var view=VIEWS[pageview]

    const setPageView=async()=>{
        setLoading(true)
        if(view && products)
        {
          var result=await postData(view.api,view.body(products))
          setProductList(result?.data||[])
        }
        else
          setProductList([])
        setLoading(false)
    }
    useEffect(function(){
        setPageView()
        window.scrollTo(0,0)
    },[location.key])

    return(<div style={{position:'relative'}}>
     <Header />
     <div style={{display:'flex',width:'99%',flexDirection:'column',justifyContent:'center',alignItems:'center'}}>
    <div style={{marginTop:30,width:'98%',display:'flex',justifyContent:'center'}}>
     <SubSubcategoryComponent category={view&&products?view.title(products):''} data={productList} loading={loading} />
    </div>
    <div style={{ borderTop:'1px solid #ececec', height:20, margin:0.1 }}></div>
    <div style={{margin:10,width:'98%',display:'flex',justifyContent:'center'}}>
     <Footer />
    </div>
    <div style={{backgroundColor: '#ececec',width:'98%',display:'flex',justifyContent:'space-between',padding:0,marginLeft:0,marginRight:0}} >
     <Bottom />
    </div>
    </div>
    </div>)

}
