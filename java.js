function myDisplayer(some) {
    document.getElementById("data").innerHTML = some;   
}

fetch('https://jsonplaceholder.typicode.com/posts').then(response => 
    response.json())
    .then(data => {
        const randomItems =[];
         for(let i=0; i<5; i++){
            const randomIndex = Math.floor(Math.random() * data.length);
             randomItems.push(data[randomIndex]);
         }

         let html = '';
for (let i = 0; i < randomItems.length; i++) {
    html += '<div class="bg-blue-200 border border-gray-200 rounded-xl p-6 mb-4 max-w-2xl mx-auto shadow-sm w-full">';
    html += '<span class="text-xs bg-indigo-50 text-indigo-500 px-3 py-1 rounded-full"">User ' + randomItems[i].userId + '</span>';
    html += '<h3 class="text-xl font-semibold text-black mt-2 mb-1">' + randomItems[i].title + '</h3>';
    html += '<p class="text-base text-black leading-relaxed">' + randomItems[i].body + '</p>';
    html += '</div>';
}

        myDisplayer(html);
    }).catch(error => {
        console.error('Error fetching data:', error);
    });