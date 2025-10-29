if('serviceWorker' in navigator ){
    console.log('will the service worker register?');
    navigator.serviceWorker.register('sw.js')
    .then(function(reg){
        console.log('yes it did');
    }).catch(function(err){
        console.log('no it didnt. this happed',err);
    });
}else{
    console.log('service workers are not supported');
};