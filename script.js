let expenses=
JSON.parse(
localStorage.getItem(
"expenses"
)
)||[];

let budget=
localStorage.getItem(
"budget"
)||0;

document.getElementById(
"budgetShow"
).innerHTML=
"Budget ₹"+budget;

showExpenses();

function setBudget(){

budget=
document.getElementById(
"budget"
).value;

localStorage.setItem(
"budget",
budget
);

document.getElementById(
"budgetShow"
).innerHTML=
"Budget ₹"+budget;

showExpenses();

}

function addExpense(){

let title=
document.getElementById(
"title"
).value;

let amount=
document.getElementById(
"amount"
).value;

let category=
document.getElementById(
"category"
).value;

let obj={

title,
amount:Number(amount),
category

};

expenses.push(obj);

localStorage.setItem(

"expenses",

JSON.stringify(
expenses

)

);

showExpenses();

drawChart();

}

function showExpenses(){

let list=
document.getElementById(
"expenseList"
);

list.innerHTML="";

let total=0;

expenses.forEach(
(x,index)=>{

total+=x.amount;

list.innerHTML+=`

<div class="expense">

${x.title}

₹${x.amount}

${x.category}

<button
onclick=
"deleteExpense(${index})">

Delete

</button>

</div>

`;

}

);

let remain=
budget-total;

document.getElementById(
"remaining"
).innerHTML=

"Remaining ₹"+remain;

drawChart();

}

function deleteExpense(i){

expenses.splice(
i,
1
);

localStorage.setItem(

"expenses",

JSON.stringify(
expenses)

);

showExpenses();

}

function searchExpense(){

let value=
document.getElementById(
"search"
).value
.toLowerCase();

let items=
document.querySelectorAll(
".expense"
);

items.forEach(
x=>{

if(

x.innerText
.toLowerCase()
.includes(
value
)

)

x.style.display=
"flex";

else

x.style.display=
"none";

}

);

}

function filterExpense(){

let category=
document.getElementById(
"filter"
).value;

let items=
document.querySelectorAll(
".expense"
);

items.forEach(
x=>{

if(

category=="All"

||

x.innerText
.includes(
category
)

)

x.style.display=
"flex";

else

x.style.display=
"none";

}

);

}

function drawChart(){

let ctx=
document.getElementById(
"myChart"
);

new Chart(

ctx,

{

type:"pie",

data:{

labels:
expenses.map(
x=>x.category
),

datasets:[{

data:
expenses.map(
x=>x.amount
)

}]

}

}

);

}