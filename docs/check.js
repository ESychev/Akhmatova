window.verifyText=function(a){
 const facts=[
 [/«?вечер»?/i,1912,'«Вечер»'],
 [/ч[её]тки/i,1914,'«Чётки»'],
 [/белая стая/i,1917,'«Белая стая»'],
 [/оксфорд/i,1965,'Почётная степень Оксфорда'],
 [/родил(?:ась|ся).*?(одесс|фонтан)|ахматова родилась/i,1889,'Год рождения Ахматовой']
 ];
 const lines=[];
 for(const [pattern,year,name] of facts){
  const sentences=a.split(/[.!?\n]/).filter(s=>pattern.test(s));if(!sentences.length)continue;
  const dates=sentences.flatMap(s=>s.match(/\b(?:18|19)\d{2}\b/g)||[]);
  lines.push((dates.length?(dates.includes(String(year))?'Год упомянут · ':'Сверьте год · '):'Для справки · ')+name+' — '+year)
 }
 return lines.join('\n')
}
