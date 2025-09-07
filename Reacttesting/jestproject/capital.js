// function capitalize(str) {
//   if (!str) return ""; 
//   return str.charAt(0).toUpperCase() + str.slice(1);
// }

// module.exports=capitalize


// function oddEven(num){
//     if(num%2==0){
//         return true
//     }else{
//         return false
//     }
// }
// module.exports=oddEven


function palindrome(str){
    let j=str.length -1
    for(let i=0;i<str.length/2;i++){
        if(str[i]!=str[j]){
            return false
    }
    j--;
    }
    return true;
}

module.exports=palindrome