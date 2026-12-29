export async function api(path,method='GET',body){
 const response=await fetch((import.meta.env.VITE_API_URL||'/api')+path,{method,headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
 const data=await response.json().catch(()=>null)
 if(!response.ok||!data)throw Error(data?.message||'Check that the backend is running.')
 return data
}
export const items=(id='',method,body)=>api(id?'/items/'+id:'/items',method,body)
export const categories=['Electronics','ID Card','Books','Bags','Accessories','Other']
