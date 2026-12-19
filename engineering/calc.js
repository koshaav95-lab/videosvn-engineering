function compute(k,a,b,c,d){
 if(![a,b,c,d].every(Number.isFinite)||!Number.isInteger(a)||a<1||a>10000||b<=0||b>100000||c<=0||c>100000||d<0||d>500||(k!==1&&!Number.isInteger(c)))return null;
 const n=[a*b*c*0.0108,a*b,a*b*c][k];
 return [n,n*(1+d/100)];
}
if(typeof document!=='undefined') document.querySelectorAll('form').forEach((f,k)=>{
 const fields=Array.from(f.querySelectorAll('input'));
 const update=()=>{
 const res=compute(k,...fields.map(x=>x.value.trim()?Number(x.value.replace(',','.')):NaN));
 const fmt=x=>x.toLocaleString('ru-RU',{maximumFractionDigits:4});
 f.querySelector('output').textContent=res?fmt(res[1])+' '+['ТБ','Вт','Мбит/с'][k]:'Проверьте поля';
 f.querySelector('small').textContent=res?(k===1?'Без запаса '+fmt(res[0])+' Вт · '+(res[1]>Number(fields[2].value.replace(',','.'))+1e-8?'Бюджет ниже цели':'В пределах бюджета'):'Без запаса '+fmt(res[0])+' '+(k?'Мбит/с':'ТБ')):'Введите положительные числа. Количество — целое, запас от 0 до 500%.';
 };
 f.oninput=update; f.onsubmit=e=>e.preventDefault(); update();
});
if(typeof module!=='undefined')module.exports=compute;
