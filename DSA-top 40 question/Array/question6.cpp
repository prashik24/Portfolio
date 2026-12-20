6. Remove Duplicates from Sorted Array

#include <bits/stdc++.h>
using namespace std;
int main (){


set <int>  s;

for( int i =0; i<arr.size(); i++){

    s.insert(a[i]);
}

for(int x: s){

    cout<<x<<" ";
}
}

time O(nlog n);

optimal solution

int i=0;

for(int j=1; j<arr.size(); j++){
if(a[j]!=a[i]){

    i++;
    a[i]=a[j]
}

}