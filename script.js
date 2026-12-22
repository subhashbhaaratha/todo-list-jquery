let ulTasks = $('#ulTasks') 
let btnAdd = $('#btnAdd') 
let btnReset = $('#btnReset') 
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

inpNewTask.keypress((e)=>{
    if(e.key === 'Enter') addItem()
})

btnAdd.click(addItem)
btnReset.click(()=>inpNewTask.val(''))
