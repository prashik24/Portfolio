// two sum problem 
// given an array and a target , return the indices of two elements whose sum equal to target 4
// bruth force 
#include <bits/stdc++.h>
using namespace std;
int main (){

for(int i=0; i<n; i ++){

    for(int j=i+1; j<n; j++){

        if(a[i]+a[j]==target){

            return{ i, j};
        }
    }
}
return {};

}
O(n2)

//optimal solution
 vector<int> two sum ( vector<int>& num , int target){
    int s= num.size();
    unordered_map<int, int> map;

    for( int i=0; i<s; i++){

        int need=target -nums[i];

        if(map.find(need)!=map.end()){

            return{ map[needed], i};
        }
        map[nums[i]]=i;
    }
    return {}

 }
 o(n)

 /*
 1. Create an unordered map to store element and index.
2. Calculate the complement (needed).
3. Search for the complement in the map.
4. If found, return both indices.
5. Otherwise, store the current element and its index.*/