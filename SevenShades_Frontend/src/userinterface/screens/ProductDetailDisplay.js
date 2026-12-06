import Header from "../components/Header"
import Footer from "../components/Footer"
import Bottom from "../components/Bottom"
import {useState,useEffect} from 'react'
import { postData } from "../../services/FetchDjangoApiService"
import ProductDetailComponent from "../components/ProductDetailComponent"
import YouMightAlsoLikeComponent from "../components/YouMightAlsoLikeComponent"
import StyleItWithComponent from "../components/StyleItWithComponent"
import RecentlyViewedComponent from "../components/RecentlyViewedComponent"
import { useLocation,Navigate } from "react-router-dom"
export default function ProductDetailDisplay(props) {
  var location=useLocation()
  var productid=location.state?.productid
  const [productList,setProductList]=useState([])
  const [loading,setLoading]=useState(true)
  var fetchAllProducts=async()=>{
    setLoading(true)
    var result=await postData('user_productsdetails_by_id',{productid:productid})
    setProductList(result?.data||[])
    setLoading(false)
  }
  useEffect(function(){
    if(productid){
      fetchAllProducts()
      window.scrollTo(0,0)
    }
  },[productid])

  if(!productid)
    return <Navigate to="/home" replace />

  return (
    <div style={{ width: '100%' }}>
      <Header />

      <div style={{ display: 'flex', width: '100%', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ display: 'flex', marginTop: 30, width: '90%', maxWidth: 1200, justifyContent: 'center' }}>
          <ProductDetailComponent productList={productList} loading={loading} />
        </div>
        <div style={{ borderTop: '1px solid #ececec', width: '90%', margin: 20}}></div>
        <div style={{ display: 'flex', width: '90%', maxWidth: 1200, margin: 30, justifyContent: 'center' }}>
          <YouMightAlsoLikeComponent product={productList[0]} />
        </div>
        <div style={{ display: 'flex', width: '90%', maxWidth: 1200, margin: 30, justifyContent: 'center' }}>
          <StyleItWithComponent product={productList[0]} />
        </div>
        <div style={{ display: 'flex', width: '90%', maxWidth: 1200, margin: 30, justifyContent: 'center' }}>
          <RecentlyViewedComponent product={productList[0]} />
        </div>
      </div>
      <div style={{ borderTop: '1px solid #ececec', height: 20, margin: 0.1 }}></div>
      <div style={{ margin: 10, width: '100%', display: 'flex', justifyContent: 'center' }}>
        <Footer />
      </div>
      <div style={{ backgroundColor: '#ececec', width: '100%', display: 'flex', justifyContent: 'space-between', padding: 0, marginLeft: 0, marginRight: 0 }} >
        <Bottom />
      </div>
    </div>
  );
}
