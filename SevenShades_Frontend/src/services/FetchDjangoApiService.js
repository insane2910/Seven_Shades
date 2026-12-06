import axios  from "axios";
import { demoGet, demoPost } from "../demo/demoApi";
// Demo build (GitHub Pages): no backend, data and images are bundled with the site.
const isDemo=process.env.REACT_APP_DEMO==='true'
// Backend URL. Override with REACT_APP_SERVER_URL in a .env file if Django runs elsewhere.
var serverURL=isDemo?(process.env.PUBLIC_URL||''):(process.env.REACT_APP_SERVER_URL || 'http://127.0.0.1:8000')
const postData=async(url,body)=>
{ if(isDemo) return demoPost(url,body)
  try
    {
        var response=await axios.post(`${serverURL}/api/${url}`,body)
        var result=response.data
        return result
    }
    catch(e)
    {
        console.log("API error",url,e)
        return {status:false,data:[],message:'Server not reachable'}
    }

}


const getData=async(url)=>
{ if(isDemo) return demoGet(url)
  try
    {
        var response=await axios.get(`${serverURL}/api/${url}`)
        var result=response.data
        return result
    }
    catch(e)
    {
        console.log("API error",url,e)
        return {status:false,data:[],message:'Server not reachable'}
    }

}


export {serverURL,postData,getData,isDemo}
