const login=()=>{
   
  dom=document.querySelectorAll(".logininput")
  console.log(dom);

  
 let logindata=JSON.parse(localStorage.getItem("register_data"))
 console.log(logindata);

 let s=logindata.find((num)=>{

     if(num["name"]==dom[0].value)
     {   
        if(dom[1].value==num["pass1"])
          {
            alert("passwored is matched")

            window.setTimeout(()=>
            {
                window.location["href"]="home.html"
              
            },2000)
             dom[0].style.borderColor="green";
               dom[1].style.borderColor="green";
            return true
          }else{

          }
         
        
     }
 })
 if(s==undefined)
 {
      dom[0].style.borderColor="red";
                dom[1].style.borderColor="red";
             
    alert("user is not fund")

 }
 else
 {
     localStorage.setItem("login__user",JSON.stringify(s))
 }
 console.log(s);
 
 

}