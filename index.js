
///register


  
   let user_data=[]
      
   dom=document.getElementsByClassName("header-input")
      console.log(dom);
      

//auth auth

//name auth



 dom=document.getElementsByClassName("header-input")
    
fname=document.getElementById("fname");
lname=document.getElementById("lname");
// console.log(fname);
// console.log(lname);




       fname.addEventListener('input',demo);
        lname.addEventListener('input',demo);

 function demo()
 {
 if(fname.value.includes("*")||fname.value.includes("#")||fname.value.includes(".")||fname.value.includes("@")||fname.value.includes(" "))
      {
   
      
    
        
  
          fname.style.borderColor ="red";
                   fname.style.color ="red";

      }
      else
      {
        
       fname.style.borderColor = "black";
                  fname.style.color = "black";
      }

      if(lname.value.includes("*")||lname.value.includes("#")||lname.value.includes(".")||lname.value.includes("@")||lname.value.includes(" "))
      {
   

  
           lname.style.borderColor = "red";
                 lname.style.color = "red";

      }
      else
      {
        lname.style.borderColor = "black";
                   lname.style.color = "black";
      }



 }
     

    
//password auth
    


const register=()=>{
  
  let lose_data=JSON.parse(localStorage.getItem("register_data"))
  console.log(dom[0].value);
  

  console.log("klkklkk");
  
  console.log(lose_data);
  
    console.log("klkklkk");
    let ggg;

    if(lose_data!=null)
    {
      let g=lose_data.find((item)=>{
               if(item["name"]==dom[0].value)
               {
                    //  alert("duplication")
                     ggg=true;
                    return true;
                  
               }
               else{
                    ggg=false;
               }
           })

          }
          else{
               ggg=false
          }     
           
  
  dom=document.getElementsByClassName("header-input")

 
  
  

   
      
   

if(dom[0].value!="")
{
if(dom[2].value.includes(" "))
        {
              dom[2].style.borderColor="red"
             dom[3].style.borderColor="red"
         
             setTimeout(()=>{
                alert("white space not allowed in password")
             },2000)
        }
        
       else if(dom[2].value!==dom[3].value)
        {
             dom[2].style.borderColor="red";
              dom[3].style.borderColor="red";
              
              
              alert("password one and two are not mathcing")
             
        }
        else if(dom[2].value.includes("*")==false&&dom[2].value.includes("#")==false&&dom[2].value.includes(".")==false&&dom[2].value.includes("@")==false&&dom[2].value.includes("$")==false&&dom[2].value.includes("&")==false&&dom[2].value.includes(">")==false&&dom[2].value.includes("<")==false&&dom[2].value.includes("(")==false)
        {
         
             dom[2].style.borderColor="red";

              dom[3].style.borderColor="red";
              setTimeout(()=>{
                alert("a special charector is required")
              },2000)
        }
        else if(dom[2].value.length<=7)
        {
             dom[2].style.borderColor="red";

              dom[3].style.borderColor="red";
              alert("required 8 ")

        }
        else if(ggg==true)
        {
          

               dom[0].style.borderColor="red";

              dom[0].style.borderColor="red";
       setTimeout(()=>
          {
  alert("User is alredy exsted use anouter name ")
          },3000)
             
                  
        }
        else{
              dom[2].style.borderColor="green";
              dom[3].style.borderColor="green";
              alert("register successfully")
              

            //   setTimeout(()=>
            // {
            //    window.location.href="login.html" 
            // },3000)
              let lose_data=JSON.parse(localStorage.getItem("register_data"))
   console.log("my data");
     
   console.log(lose_data);
///checking the duplication 
//    if(lose_data!=null)
//    {
//        lose_data.find((num)=>{
//           if(num["name"]==dom[0].value)
//               {
//                alert("this user alredy exist try anouther name");
//                return true;
//               }
//        })

//    }
//    else 
//    {
     
      
//    }
  

const user={
   
 name:dom[0].value,
 lastname:dom[1].value,
pass1:dom[2].value,
 pass2:dom[3].value
}


console.log(user);
console.log("hello");



if(lose_data!=null)
{
   
lose_data.forEach((element) => {
     // console.log(element["name"]);

     // console.log(element["name"]);
     
     user_data.push(element);
     
});

// user_data=lose_data;
}




user_data.push(user);
console.log("--------------");

console.log(user_data);
console.log("--------------");

// localStorage.removeItem("register_data");
// localStorage.removeItem("register_data

// localStorage.clear();
localStorage.setItem("register_data",JSON.stringify(user_data))



 user_data=[];
console.log("brttt");
console.log(user_data);

window.location.href="login.html"
   
        }

}
else
{
     dom[0].style.borderColor="red";

              dom[0].style.borderColor="red";
   alert("no value")
}
   



 

    
       
}

  

