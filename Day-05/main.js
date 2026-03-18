const expense = ()

const addExpense = () => {
    event.preventDefault()

    const title = document.getElementById("title").Value;
    const amount = document.getElementById("amount").value;
    const category = document.getElementById("category").value;
    const date = document.getElementById("date").value;

    console.log(title, amount, category, date);

    const newEpense = {
        id: Date.now().toString(),
        title,
        amount: Number(amount),
        category,
        date
    }

   if (editId === -1)(
    expense.push(newExpense);
   )else(
     expense.push(newExpense)
   
   
   
     renderExpense();


   document.getElementById("change-btn").innerText = "Add Expense";

     //title = "";
    // amount = "";
    // category = "";
    // date = "";
    event.target.();
}

const renderExpense =() => {
   const expenseList = document.getElementById("expenseList");

   expenseList.innerHTML = "";
   
   expense.foreach:((item, idx) => {
      console.log(item);

        let rowdata =
             <tr>
               <td>$(item.title)</td>
               <td>$(item.amount)</td>
               <td>$(item.category)</td>
               <td>$(item.date)</td>
               <td> 
                  <td><button> oncLick="updateExpense($)">Edit</button></td>
                  <td><button> oncLick=Delete</button></td>
               </td>
            </tr>
        ;
        expenseList.innerHTML += rowdata;
    })

    updateTotalValue()
}

const updateExpense = (idx) => {
    console.log(idx);

    const e = expnese(idx)
    console.log(e);

    document.getElementById("title").value = e. title;
    document.getElementById("amount").value = e.amount;
    document.getElementById("category").value = e.category;
    document.getElementById("date").value = e.date;


    editId = idx;
    if(editId !== -1)(
        document.getElementById("change-btn").innerText = "Update Expense";
    )else(
        document.getElementById("change-btn").innerText = "Add "


}


const deleteExpense = () => {
     const foundID = expense.findIndex((item) => item.id === itemID)
    console.log(foundID);

    if(foundID !== -1)
      expense.splice(foundID, 1);
    
    renderExpense();
}

const updateTotalValue = () => {
    let total = expense.reduce((sum, curr) => sum + curr,amount, 0)

    document.getElementById('total').innerText = total;
}

renderExpense();