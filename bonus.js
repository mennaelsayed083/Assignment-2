function findKthPositive(arr, k) {
   for(let i=0;i<arr.length;i++){
    if(arr[i]<=k){
        k++
    }else{
        break;
    }
   }return k
}
console.log(findKthPositive([2,3,4,7,11],5))