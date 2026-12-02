const STORAGE_KEY = "pennywise_expenses_v1";
const BUDGET_KEY = "pennywise_monthly_budget_v1";
const COLORS = {Food:"#75a987",Travel:"#e4a16e",Education:"#8c82c6",Shopping:"#d77d83",Entertainment:"#d2b45f",Other:"#8c9a9e"};
const $ = id => document.getElementById(id);
let expenses = loadExpenses();
let budget = Number(localStorage.getItem(BUDGET_KEY)) || 5000;
let showAll = false;
let toastTimer;

function loadExpenses(){ try{return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];}catch{return [];} }
function save(){localStorage.setItem(STORAGE_KEY,JSON.stringify(expenses));localStorage.setItem(BUDGET_KEY,String(budget));}
function dateKey(date){const d=new Date(date);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;}
function currentMonth(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`;}
function inCurrentMonth(item){return item.date.startsWith(currentMonth());}
function money(value){return "₹"+Number(value).toLocaleString("en-IN",{maximumFractionDigits:2});}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function showToast(message){const el=$("toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2400);}
function openExpense(){ $("expense-form").reset();$("expense-date").value=dateKey(new Date());$("expense-dialog").showModal();$("expense-title").focus();}
function closeExpense(){$("expense-dialog").close();}
function monthExpenses(){return expenses.filter(inCurrentMonth);}
function render(){
  const month=monthExpenses(), total=month.reduce((s,e)=>s+Number(e.amount),0), left=budget-total;
  $("date-display").textContent=new Date().toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short",year:"numeric"});
  $("today-label").textContent=new Date().toLocaleDateString("en-IN",{weekday:"long"}).toUpperCase()+" · YOUR FINANCE SPACE";
  $("month-spent").textContent=money(total);$("budget-left").textContent=money(left);$("transaction-count").textContent=month.length;
  $("month-caption").textContent=month.length?`${month.length} expense${month.length===1?"":"s"} recorded this month`:"Your spending so far";
  $("budget-caption").textContent=left>=0?"Available within your budget":"You are over your monthly budget";
  $("budget-total").textContent=money(budget);$("budget-used").textContent=money(total)+" used";
  const pct=budget?Math.min(total/budget*100,100):0;$("budget-progress").style.width=pct+"%";
  $("budget-progress").style.background=total>budget?"#d77d70":"#6ca47d";
  $("budget-percent").textContent=Math.round(budget?total/budget*100:0)+"%";
  $("budget-note").textContent=total>budget?`You've crossed your budget by ${money(total-budget)}. Review your spending categories.`:left<budget*.2?`You're getting close to your limit. ${money(left)} remaining this month.`:`You have ${money(left)} left in your monthly budget. Keep tracking your expenses.`;
  renderTransactions();renderCategories(month,total);
}
function renderTransactions(){
  const query=$("search-input").value.trim().toLowerCase(), category=$("category-filter").value;
  let list=[...expenses].sort((a,b)=>b.date.localeCompare(a.date)||b.createdAt-a.createdAt);
  if(query)list=list.filter(e=>e.title.toLowerCase().includes(query)||e.category.toLowerCase().includes(query));
  if(category!=="all")list=list.filter(e=>e.category===category);
  const visible=showAll?list:list.slice(0,7);
  $("transaction-list").innerHTML=visible.map(e=>`<tr><td>${escapeHTML(e.title)}</td><td><span class="category-cell"><i class="category-dot" style="background:${COLORS[e.category]}"></i>${escapeHTML(e.category)}</span></td><td>${new Date(e.date+"T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"2-digit"})}</td><td class="amount">${money(e.amount)}</td><td><button class="delete-btn" data-delete="${e.id}" title="Delete expense" aria-label="Delete ${escapeHTML(e.title)}">×</button></td></tr>`).join("");
  $("empty-transactions").classList.toggle("visible",list.length===0);
  $("view-all").textContent=showAll?"Show less":"View all";
}
function renderCategories(month,total){
  const sums={};month.forEach(e=>sums[e.category]=(sums[e.category]||0)+Number(e.amount));
  const sorted=Object.entries(sums).sort((a,b)=>b[1]-a[1]);
  $("category-chart").innerHTML=sorted.length?sorted.map(([cat,val])=>`<div class="chart-segment" title="${cat}: ${money(val)}" style="width:${total?val/total*100:0}%;background:${COLORS[cat]}"></div>`).join(""):"";
  $("category-legend").innerHTML=sorted.length?sorted.map(([cat,val])=>`<div class="legend-item"><i class="legend-dot" style="background:${COLORS[cat]}"></i><span>${cat}</span><strong>${money(val)}</strong></div>`).join(""):'<span class="muted">No category data yet.</span>';
  if(!sorted.length)$("insight-message").textContent="Add a few expenses to discover where your money goes.";
  else {$("insight-message").textContent=`Your highest spending category this month is ${sorted[0][0]} at ${money(sorted[0][1])}.`; }
}
$("add-top").addEventListener("click",openExpense);$("empty-add").addEventListener("click",openExpense);
$("close-expense").addEventListener("click",closeExpense);$("cancel-expense").addEventListener("click",closeExpense);
$("expense-form").addEventListener("submit",e=>{
  e.preventDefault();const title=$("expense-title").value.trim(),amount=Number($("expense-amount").value),date=$("expense-date").value;
  if(!title||!Number.isFinite(amount)||amount<=0||!date){showToast("Please enter valid expense details.");return;}
  expenses.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,7),title,amount,category:$("expense-category").value,date,createdAt:Date.now()});
  save();closeExpense();render();showToast("Expense added successfully.");
});
$("transaction-list").addEventListener("click",e=>{
  const btn=e.target.closest("[data-delete]");if(!btn)return;
  const item=expenses.find(x=>x.id===btn.dataset.delete);expenses=expenses.filter(x=>x.id!==btn.dataset.delete);save();render();showToast(item?`${item.title} deleted.`:"Expense deleted.");
});
$("search-input").addEventListener("input",()=>{showAll=true;renderTransactions();});
$("category-filter").addEventListener("change",()=>{showAll=true;renderTransactions();});
$("view-all").addEventListener("click",()=>{showAll=!showAll;renderTransactions();});
$("edit-budget").addEventListener("click",()=>{$("budget-input").value=budget;$("budget-dialog").showModal();});
$("close-budget").addEventListener("click",()=>$("budget-dialog").close());
$("cancel-budget").addEventListener("click",()=>$("budget-dialog").close());
$("budget-form").addEventListener("submit",e=>{
  e.preventDefault();const value=Number($("budget-input").value);if(!Number.isFinite(value)||value<=0){showToast("Enter a valid budget amount.");return;}
  budget=value;save();$("budget-dialog").close();render();showToast("Monthly budget updated.");
});
render();
