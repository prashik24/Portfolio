4. Find Duplicate Number

 for( int i=0; i<n; i++){

    for(int j=i+1; j<n; j++){

        if( arr[i]==arr[j]){

            return arr[i];
        }
    }
 }

 return -1;
 o(n2)