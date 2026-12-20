//Second Largest Element in an Array

// bruth force sort the array 
// serach second last element nums[n-2]

sort(arr.begin(), arr.end());
int largest= arr[arr.size()-1]// arr.back()

for( int i=arr.size()-2 ; i>=0 i--){

    if(arr[i]!=largest){

        return arr[i];
    }
    return -1;

}
// O(nlogn)

// optimal solution 
 int secondlargest (vector<int> & arr){

    int largest =INT_MIN;
    int second= INT_MIN;
 }

 for( int i=0; i<n; i++){

    if( arr[i]>largest){

        largest =arr[i];
        second=largest;
    }
    else if ( arr[i]<largest && arr[i]>second){
        second=arr[i];


    }

    if( second==INT_MIN){
        return -1;
    }

     return second ;
 }
 time O(n);
