import { useState,useEffect } from "react"
import { serverURL } from "../../services/FetchDjangoApiService"
import {useNavigate} from "react-router-dom"
export default function SubSubcategoryComponent(props)
{
    const navigate=useNavigate()
    var items=props?.data||[]
    const [sort,setSort]=useState('Recommended')
    const [category,setCategory]=useState('')
    const [brand,setBrand]=useState('')

    // reset filters whenever a new product list arrives
    useEffect(function(){
        setSort('Recommended'); setCategory(''); setBrand('')
    },[props.data])

    const handleNextPage=(item)=>{
    navigate('/productdetaildisplay',{state:{productid:item.id}})
    }

    const unique=(list,key,label)=>{
        var map={}
        list.forEach(item=>{ if(item[key]) map[item[key].id]=item[key][label] })
        return Object.entries(map)
    }
    var categories=unique(items,'subcategoryid','subcategoryname')
    var brands=unique(items,'brandid','brandname')

    var visible=items.filter(item=>(category===''||item.subcategoryid?.id==category)&&(brand===''||item.brandid?.id==brand))
    if(sort==="What's New") visible=[...visible].sort((a,b)=>b.id-a.id)
    else if(sort==='Name A-Z') visible=[...visible].sort((a,b)=>a.productname.localeCompare(b.productname))
    else if(sort==='Name Z-A') visible=[...visible].sort((a,b)=>b.productname.localeCompare(a.productname))

    const showAllItems=()=>{
        return visible.map((item)=>{
            return <div key={item.id} style={{ cursor:'pointer', display: 'flex', flexDirection: 'column', justifyContent: 'center', margin: '10px', flexWrap: 'wrap', maxWidth: '300px' }} onClick={()=>handleNextPage(item)} >
            <div>
                <img src={`${serverURL}${item.icon}`} loading="lazy" style={{ width: 300, height: 400, objectFit:'cover' }} alt={item.productname} />
            </div>
            <div style={{ fontSize: 13, color:'#666', letterSpacing: 0.5, textAlign: 'center', marginTop: '5px' }}>
                {item.brandid?.brandname}
            </div>
            <div style={{ fontSize: 16, letterSpacing: 0.5, textAlign: 'center', marginTop: '2px' }}>
                {item.productname}
            </div>
        </div>

        })
    }

    const selectStyle={ width: '200px',fontSize: '16px',color:"#666", backgroundColor: '#ececec', border: '1px solid #ccc', borderRadius: '4px', padding: '6px 10px'}

    const showDropDowns=()=>{
        return(<>
            <div style={{margin:'0 4px'}}>
              <select value={sort} onChange={(e)=>setSort(e.target.value)} style={selectStyle}>
                {['Recommended',"What's New",'Name A-Z','Name Z-A'].map(o=><option key={o} value={o}>Sort: {o}</option>)}
              </select>
            </div>
            <div style={{margin:'0 4px'}}>
              <select value={category} onChange={(e)=>setCategory(e.target.value)} style={selectStyle}>
                <option value=''>Category: All</option>
                {categories.map(([id,name])=><option key={id} value={id}>{name}</option>)}
              </select>
            </div>
            <div style={{margin:'0 4px'}}>
              <select value={brand} onChange={(e)=>setBrand(e.target.value)} style={selectStyle}>
                <option value=''>Brand: All</option>
                {brands.map(([id,name])=><option key={id} value={id}>{name}</option>)}
              </select>
            </div>
            <div style={{margin:'0 4px',alignSelf:'center',color:'#666'}}>{visible.length} styles found</div>
        </>)
    }

return(<div style={{display:'flex',flexWrap:'wrap',alignItems:'center',justifyContent:'center',width:'100%'}}>
            <div style={{display:'flex',alignItems:'center',justifyContent:'center',fontWeight:'bold',fontSize:30,letterSpacing:1,margin:20}}>
            New in: {props?.category}
        </div>
        <div style={{display: 'flex', alignItems: 'flex-start', flexWrap: 'wrap',width:'100%',backgroundColor: '#ececec',padding:10,paddingLeft:120,paddingRight:70}}>
            {showDropDowns()}
            </div>
        <div style={{display:'flex',flexWrap:'wrap', alignItems: 'center',margin:'40px 60px', justifyContent: 'center',width:'100%'}}>
    {props.loading?<div style={{color:'#666'}}>Loading...</div>:visible.length==0?<div style={{color:'#666',fontSize:18}}>No products found.</div>:showAllItems()}
    </div>
    </div>)


}
