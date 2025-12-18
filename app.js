const userinputnumber = Number(prompt("Enter any number"))
if( !isNaN(userinputnumber)&& userinputnumber<=50&&userinputnumber>0){
    for(let i=1; i<=10 ; i++){
        let number =0+i ;
        console.log(userinputnumber+ "x"+ number+ "=" +  userinputnumber*number)   
    
        }  
}
else{
    alert("sorry! your input is not correct please enter a valid number")
  
}
