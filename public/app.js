const form=document.querySelector("#composer");
const input=document.querySelector("#message");
const chat=document.querySelector("#chat");
const welcome=document.querySelector("#welcome");
const send=document.querySelector("#send");
const history=[];
function addBubble(role,text){
  const el=document.createElement("div");
  el.className=`bubble ${role}`;
  const who=document.createElement("span");who.className="who";who.textContent=role==="user"?"YOU":"HAMZA'S AI";
  const body=document.createElement("span");body.textContent=text;
  el.append(who,body);chat.append(el);el.scrollIntoView({behavior:"smooth",block:"end"});
}
async function sendMessage(text){
  const value=(text||input.value).trim();if(!value)return;
  welcome.hidden=true;input.value="";input.style.height="auto";
  addBubble("user",value);history.push({role:"user",content:value});
  send.disabled=true;
  const pending=document.createElement("div");pending.className="bubble assistant";pending.textContent="Thinking…";chat.append(pending);
  try{
    const response=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:history})});
    const data=await response.json();pending.remove();
    if(!response.ok)throw new Error(data.error||"Something went wrong.");
    const reply=data.reply||"I don't have a reply yet.";history.push({role:"assistant",content:reply});addBubble("assistant",reply);
  }catch(err){pending.remove();addBubble("assistant",err.message||"I couldn't connect. Please try again.");}
  finally{send.disabled=false;input.focus();}
}
form.addEventListener("submit",e=>{e.preventDefault();sendMessage();});
input.addEventListener("input",()=>{input.style.height="auto";input.style.height=Math.min(input.scrollHeight,130)+"px";});
input.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();form.requestSubmit();}});
document.querySelectorAll(".suggestion").forEach(b=>b.addEventListener("click",()=>sendMessage(b.dataset.prompt)));
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("/sw.js").catch(()=>{}));
