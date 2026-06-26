    // document.querySelectorAll('.tabs').forEach((tab, index) => {
    //     tab.classList.toggle('active-tab', index == tabID);
    // });


const Tabcontents = [
 { content: "First Tab content to be displayed here"},
 { content: "Second Tab content to be displayed here."},
{ content: "Third Tab content to be displayed here."},
 { content: "Fourth Tab content to be displayed here."}
]

function switchTab(tabID) {
    const data = Tabcontents[tabID]
    console.log(data.content);

    document.getElementById('activetab').innerHTML=  `<p>${data.content}</p>` ;
    document.querySelectorAll('.tabs').forEach(tab => tab.classList.remove('active-tab'))
    document.querySelectorAll('.tabs')[tabID].classList.add('active-tab')
} 
switchTab('0');