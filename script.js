"use strict";
// Product records and storage settings are separate objects.
const bakeryItems = [{id:"signature",name:"Signature Loaf"},{id:"pastry",name:"Morning Pastry"},{id:"cake",name:"Celebration Cake"}];
const storageConfig = {key:"northStarFavoriteV1"};
function getSavedFavorite(){try{return localStorage.getItem(storageConfig.key)||"";}catch{return "";}}
function saveFavorite(id){try{localStorage.setItem(storageConfig.key,id);return true;}catch{return false;}}
function renderFavorites(){
 const box=document.getElementById("favorites");if(!box)return;
 const saved=getSavedFavorite();box.replaceChildren();
 bakeryItems.forEach(item=>{const button=document.createElement("button");button.type="button";button.textContent=item.name;button.setAttribute("aria-pressed",String(item.id===saved));button.addEventListener("click",()=>selectFavorite(item.id));box.append(button);});
 const chosen=bakeryItems.find(item=>item.id===saved);
 document.getElementById("favorite-status").textContent=chosen?`Remembered favorite: ${chosen.name}`:"Choose an item to save as your favorite.";
}
function selectFavorite(id){const saved=saveFavorite(id);renderFavorites();if(!saved)document.getElementById("favorite-status").textContent="Storage is unavailable in this browser. Your selection was not saved.";}
const fieldRules=[
 {id:"customer-name",error:"name-error",check:v=>v.trim().length>0,message:"Please enter your name."},
 {id:"customer-email",error:"email-error",check:v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),message:"Enter a valid email address."},
 {id:"request-type",error:"type-error",check:v=>v!=="",message:"Choose a request type."},
 {id:"item-details",error:"details-error",check:v=>v.trim().length>=10,message:"Enter at least 10 characters of item details."}
];
function validateField(rule){const input=document.getElementById(rule.id);const valid=rule.check(input.value);document.getElementById(rule.error).textContent=valid?"":rule.message;input.classList.toggle("invalid",!valid);input.setAttribute("aria-invalid",String(!valid));return valid;}
function setupForm(){const form=document.getElementById("inquiry-form");if(!form)return;fieldRules.forEach(rule=>{const input=document.getElementById(rule.id);input.addEventListener("input",()=>validateField(rule));input.addEventListener("change",()=>validateField(rule));});form.addEventListener("submit",event=>{event.preventDefault();const results=fieldRules.map(validateField);const valid=results.every(Boolean);const status=document.getElementById("form-status");status.textContent=valid?"Your details look ready. This demo does not send requests.":"Please correct the highlighted fields above.";if(!valid)document.getElementById(fieldRules[results.indexOf(false)].id).focus();});}
document.addEventListener("DOMContentLoaded",()=>{renderFavorites();setupForm();});
