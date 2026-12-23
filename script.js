let ulTasks = $('#ulTasks') 
let btnAdd = $('#btnAdd') 
let btnReset = $('#btnReset') 
let btnCleanUp = $('#btnCleanUp') 
let btnSort = $('#btnSort') 
let inpNewTask = $('#inpNewTask') 

function addItem(){
    if(inpNewTask.val().trim() === ''){
        return ;
    }
    
    let listItem = $('<li>',{
        'class' : 'list-group-item',
        text : inpNewTask.val()
    })
        listItem.click(()=>{
        listItem.toggleClass('done')
    })
    
    ulTasks.append(listItem) ;
    inpNewTask.val('');
}
function clearDone(){
    $('#ulTasks .done').remove()
}
function sortTasks(){
    $('#ulTasks .done').appendTo(ulTasks) 
}

inpNewTask.keypress((e)=>{
    if(e.key === 'Enter') addItem()
})

btnAdd.click(addItem)
btnReset.click(()=>inpNewTask.val(''))
btnSort.click(sortTasks) 
btnCleanUp.click(clearDone)  

