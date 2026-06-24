

let user=JSON.parse(localStorage.getItem("login__user"))
console.log(user);
console.log(user.name);

class home
{   
  
    constructor(name,b)
    {
      this.name=name
      this.balance=b
    }
  
    add(money)
    {
        this.balance=this.balance+Number(money);
    }
    widrow(money)
    {
        this.balance=this.balance-Number(money) 
    }
   
    ac_balance()
    {
        return this.balance

        
    }
    
 

}


dom=document.getElementsByTagName("h4");

console.log(dom[0]);
dom[0].textContent+=user.name


obj=new home(user.name,0);
console.log("baba");
console.log(obj);




function add()
{

      
    dom2=document.getElementById("i1")
console.log(dom2);

console.log(dom2.value);
obj.add(dom2.value)
dom3=document.getElementById("list");
 let s=obj.ac_balance()
dom3.innerHTML=`<li>${s}</li>`
    
}


function remove()
{

    dom3=document.getElementById("list");
    console.log(dom3);
    
      dom4=document.getElementById("i2")
console.log(dom4);
console.log(dom4.value);

obj.widrow(dom4.value)
let s=obj.ac_balance();
dom3.innerHTML=`<li>${s}</li>`
   
}

// obj=new home(user["name"],0);

// console.log(obj);


// obj.add(10000);
// obj.ac_balance();



// localStorage.setItem("bank_data",JSON.stringify(obj))



//  bank=JSON.parse(localStorage.getItem("bank_data"))


//  if(bank!=null)
//  {
    
//         bank.forEach((num)=>
//         {
//             if(num["name"]==user.name)
//             {
//                 console.log(num["name"]);
//                  obj=new home(user["name"],);
                
//             }
//         })
         


//  }
//  else{
 
    
//       obj=new home(user["name"],0);
//       console.log(obj);

//       localStorage.setItem("bank__data",obj)
      

//  }
