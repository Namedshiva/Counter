const add=document.getElementById("additon");
const sub=document.getElementById("subtraction");
const reset=document.getElementById("reset");
const show= document.getElementById("show");
let count=0;
let round= 0;

add.onclick=function sum(){
 count++;
    if(count==108){
        round++;
        count=0;
    }
   
  show .textContent=count;
    document.getElementById("rounds").textContent=round;

}

sub.onclick=function dec(){
    if(count>0){
        count--;
    }
 show .textContent=count;
}

reset.onclick=function(){
    count=0;
    show.textContent=count;
}




   