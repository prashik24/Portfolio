Move all zeroes to the end while maintaining the relative order of non-zero elements


#include <bits/stdc++.h>
using namespace std;
int main (){
 vector<int> n
int c=0;
 for(int i=0; i<n; i++){

    if(a[i]!==0)}{

        n.push_back(a[i]);
        c++;
 }

 for ( int i=0 ; i<n-c; i++){

    n.push_back(0);
 }
}

optimal

void move zero (vector <int> & a){

    int j=0;
    for(int i=0; i<a.size(); i++){

        if(a[i]!=0){

            swap(a[i] , a[j]);
            j++;
        }
    }
}