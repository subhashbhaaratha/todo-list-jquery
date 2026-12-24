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
    toggleInputBtns()
}
function clearDone(){
    $('#ulTasks .done').remove()
    toggleInputBtns()
}
function sortTasks(){
    $('#ulTasks .done').appendTo(ulTasks) 
}
function toggleInputBtns(){
    let isEmpty = inpNewTask.val().trim() === '' ;
    let hasTasks = ulTasks.children().length >0 ;
    
        btnAdd.prop('disabled', isEmpty)
        btnReset.prop('disabled', inpNewTask.val() == '')
        btnSort.prop('disabled', !hasTasks)
        btnCleanUp.prop('disabled', !hasTasks)
}

inpNewTask.on('input', ()=>{
    toggleInputBtns()
   
})


inpNewTask.keydown((e)=>{
    if(e.key === 'Enter') addItem()
})

btnAdd.click(addItem)
btnReset.click(()=>{
    inpNewTask.val('')
    toggleInputBtns()
})
btnSort.click(sortTasks) 
btnCleanUp.click(clearDone)  

