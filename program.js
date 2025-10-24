var findTheDifference = function(s, t) {
    const sortedS = s.split('').sort().join('');
    const sortedT =t.split('').sort().join('');
    for(var i =0 ; i<t.length ; ++i){
        if(sortedS[i] !== sortedT[i])
        {
            return sortedT[i]
        }
    }
};
