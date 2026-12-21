let ulTasks = $('#ulTasks') 
let btnAdd = $('#btnAdd') 
let btnClear = $('#btnClear') 
let inpNewTask = $('#inpNewTask') 

function addItem(){
    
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

inpNewTask.keypress((e)=>{
    if(e.key === 'Enter') addItem()
})

btnAdd.click(addItem)
btnClear.click(()=>inpNewTask.val(''))
