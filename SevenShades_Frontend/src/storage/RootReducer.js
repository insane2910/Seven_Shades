// Cart (product) and logged-in user are kept in Redux and mirrored to localStorage
// so they survive a page refresh.
const STORAGE_KEY='SEVENSHADES_STATE'

const loadState=()=>{
  try{
    var saved=JSON.parse(localStorage.getItem(STORAGE_KEY))
    if(saved && typeof saved==='object')
      return {product:saved.product||{},user:saved.user||{}}
  }catch(e){}
  return {product:{},user:{}}
}

export const saveState=(state)=>{
  try{ localStorage.setItem(STORAGE_KEY,JSON.stringify({product:state.product,user:state.user})) }catch(e){}
}

var initialState=loadState()

export default function RootReducer(state=initialState,action)
{
  switch(action.type)
  {
    case "ADD_PRODUCT":
        return {...state,product:{...state.product,[action.payload[0]]:{...action.payload[1]}}}

    case "DELETE_PRODUCT":
        {
          var product={...state.product}
          delete product[action.payload[0]]
          return {...state,product}
        }
    case "CLEAR_CART":
        return {...state,product:{}}

    case "ADD_USER":
        // only one customer can be signed in at a time
        return {...state,user:{[action.payload[0]]:action.payload[1]}}

    case "LOGOUT_USER":
        return {...state,user:{}}

    default:
        return state
  }

}
