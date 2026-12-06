// In-browser stand-in for the Django API, used when the app is built with REACT_APP_DEMO=true
// (the GitHub Pages demo). Catalog data comes from demoData.json (exported from the real backend
// with the seed_demo catalog); customer accounts and addresses are kept in this browser's localStorage.
import demoData from './demoData.json'

const USERS_KEY='SEVENSHADES_DEMO_USERS'
const ADDRESS_KEY='SEVENSHADES_DEMO_ADDRESSES'
const DEMO_ADMIN={id:1,emailid:'admin@sevenshades.com',mobileno:'9999999999',adminname:'Demo Admin',picture:'profile.webp',password:'admin123'}
const DEMO_USER={mobileno:'9876543210',emailid:'demo@sevenshades.com',firstname:'Demo',lastname:'User',dob:'2000-01-01',password:'demo123'}
const READ_ONLY={status:false,message:'Editing is disabled in the online demo. Run the project locally to manage the catalog.'}

const load=(key,fallback)=>{ try{ return JSON.parse(localStorage.getItem(key))||fallback }catch(e){ return fallback } }
const save=(key,value)=>{ try{ localStorage.setItem(key,JSON.stringify(value)) }catch(e){} }
const users=()=>load(USERS_KEY,[DEMO_USER])

// accepts a plain object or FormData
const field=(body,name)=>body instanceof FormData?body.get(name):body?.[name]
const ok=(data,extra={})=>({status:true,data,...extra})
const withoutPassword=({password,...rest})=>rest

const uniqueBrands=(products)=>{
  var map={}
  products.forEach(p=>{ map[p.brandid.id]=p.brandid })
  return Object.values(map)
}

const GET={
  maincategory_list:()=>ok(demoData.maincategories),
  user_main_category_list:()=>ok(demoData.maincategories),
  user_maincategory_list:()=>ok(demoData.maincategories),
  subcategory_list:()=>ok(demoData.subcategories),
  user_subcategory_list:()=>ok(demoData.subcategories),
  brand_list:()=>ok(demoData.brands),
  user_brand_list:()=>ok(demoData.brands),
  product_list:()=>ok(demoData.products),
  productdetail_list:()=>ok(demoData.productdetails),
  banner_list:()=>ok(demoData.banner),
}

const POST={
  user_subcategory_list_by_maincategoryid:(b)=>ok(demoData.subcategories.filter(s=>s.maincategoryid.id==field(b,'maincategoryid'))),
  product_subcategory_list_by_maincategoryid:(b)=>ok(demoData.subcategories.filter(s=>s.maincategoryid.id==field(b,'maincategoryid'))),
  user_brand_list_by_category:(b)=>ok(uniqueBrands(demoData.products.filter(p=>p.maincategoryid.id==field(b,'maincategoryid')&&p.subcategoryid.id==field(b,'subcategoryid')))),
  user_products_maincategory:(b)=>ok(demoData.products.filter(p=>p.maincategoryid.id==field(b,'maincategoryid'))),
  user_products_subcategory:(b)=>ok(demoData.products.filter(p=>p.subcategoryid.id==field(b,'subcategoryid'))),
  user_products_brand:(b)=>ok(demoData.products.filter(p=>p.brandid.id==field(b,'brandid'))),
  productdetail_product_list_by_subcategoryid:(b)=>ok(demoData.products.filter(p=>p.subcategoryid.id==field(b,'subcategoryid'))),
  productdetail_brand_list_by_productid:(b)=>ok(demoData.products.filter(p=>p.id==field(b,'productid'))),
  user_productsdetails_by_id:(b)=>ok(demoData.productdetails.filter(d=>d.productid.id==field(b,'productid'))),
  user_product_search:(b)=>{
    var text=String(field(b,'search')||'').trim().toLowerCase()
    if(!text) return ok([])
    return ok(demoData.products.filter(p=>[p.productname,p.productdescription,p.brandid.brandname,p.subcategoryid.subcategoryname,p.maincategoryid.maincategoryname]
      .some(v=>String(v).toLowerCase().includes(text))))
  },
  check_admin_login:(b)=>field(b,'emailid')===DEMO_ADMIN.emailid&&field(b,'password')===DEMO_ADMIN.password
    ?ok([withoutPassword(DEMO_ADMIN)],{message:'Success'}):{status:false,data:[],message:'Fail'},
  check_user_login:(b)=>{
    var user=users().find(u=>u.mobileno==field(b,'mobile')&&u.password==field(b,'pwd'))
    return user?ok([withoutPassword(user)],{message:'Success'}):{status:false,data:[],message:'Fail'}
  },
  user_submit:(b)=>{
    var list=users()
    var user={mobileno:field(b,'mobileno'),emailid:field(b,'emailid'),firstname:field(b,'firstname'),lastname:field(b,'lastname'),password:field(b,'password'),dob:field(b,'dob')}
    if(list.some(u=>u.mobileno==user.mobileno||u.emailid==user.emailid))
      return {status:false,message:'Fail to  submit User'}
    save(USERS_KEY,[...list,user])
    return {status:true,message:'User Registered Successfully'}
  },
  fetch_user_address:(b)=>{
    var list=load(ADDRESS_KEY,[]).filter(a=>a.mobileno==field(b,'mobile'))
    return {status:list.length>0,data:list}
  },
  address_submit:(b)=>{
    var list=load(ADDRESS_KEY,[])
    var address={id:Date.now(),mobileno:field(b,'mobileno'),country:field(b,'country'),address:field(b,'address'),city:field(b,'city'),postcode:field(b,'postcode')}
    save(ADDRESS_KEY,[...list,address])
    return {status:true,message:'Address Submitted Successfully'}
  },
}

const delay=(value)=>new Promise(resolve=>setTimeout(()=>resolve(value),120))

export const demoGet=(url)=>delay(GET[url]?GET[url]():READ_ONLY)
export const demoPost=(url,body)=>delay(POST[url]?POST[url](body):READ_ONLY)
