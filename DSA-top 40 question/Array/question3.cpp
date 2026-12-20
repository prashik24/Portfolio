//Problem: An array contains distinct numbers from 0 to n, with one number missing. Find the missing number

#include <bits/stdc++.h>

using  namespace std;
int main (){

    for (int i=0; i<n; i++){
        bool found =false
        
        for( int j=0; j<n; j++){

            if(arr[j]==i){
                found=true
                break;
            }
        }

    if( !found){

        return i;

    }
    }

    
    return -1;
}

tiem complexity O(n2);

optimal we will used sum formula sum= n(n+1)/2;


int missnumber(vector<int> &arr){

    int n =arr.size();

    total =n*(n+1)/2;

    int sum=0;

    for( int i=0; i<n; i++){
        sum =sum +a[i];
    }

    return total-sum ;
}

time complexity O(n)

 


