const sql = document.documentElement.hasAttribute('data-mysql');
const spring = document.documentElement.hasAttribute('data-spring');
const progressKey = spring ? 'springCafe' : sql ? 'mysqlCafe' : 'javaCafe';
const $ = selector => document.querySelector(selector);
const done = new Set();
try {
  for (const n of JSON.parse(localStorage[progressKey] || '[]')) done.add(n);
} catch {}
function render() {
  const n = Number(location.hash.slice(1));
  const lesson = lessons[n-1];
  $('article').hidden = !lesson;
  $('#intro').hidden = $('#lessons').hidden = !!lesson;
  if (!lesson) {
    const next = lessons.findIndex((_,i)=>!done.has(i+1))+1;
    $('#start').href = '#' + (next || 1);
    $('#start').textContent = !next ? 'Review course →' : (done.size?'Continue lesson ':'Start lesson ')+next+' →';
    $('#progress').textContent = done.size+' of 7 complete';
    $('#list').innerHTML = lessons.map(([,topic],i)=>
      '<a href="#'+(i+1)+'"><b>0'+(i+1)+'</b>'+topic+'<strong>'+(done.has(i+1)?'✓':'→')+'</strong></a>').join('');
    if ((spring || sql) && location.hash==='#setup') { $('#setup').open=true; $('#setup').scrollIntoView(); }
    else if (location.hash==='#profile') document.getElementById('profile').scrollIntoView();
    else if (location.hash==='#lessons') $('#lessons').scrollIntoView();
    else window.scrollTo(0,0);
    return;
  }
  const [name,title,explanation,exercise,question,choices,answer,why] = lesson;
  const [code,output] = examples[name];
  $('article').innerHTML = `
    <a href="#lessons">← Course outline</a>
    <small>LESSON 0${n} / 07</small><h1>${title}</h1>
    <p>${explanation}</p>
    ${spring ? '<a download href="CafeAPI.zip">Download café API ↓</a>' : sql ? '<a download href="cafe.sql">Download setup and all queries ↓</a>' : `<a download href="course/${name}.java">Download ${name}.java ↓</a>`}
    <pre id="code"></pre>
    <details><summary>Predict the output, then check it</summary><pre id="out"></pre></details>
    <aside><b>Try it yourself</b><p>${exercise}</p>
    ${spring ? '<a href="#setup">Local setup instructions</a>' : sql ? 'Use the temporary tables from lesson 1 in the same MySQL connection. <a href="#setup">Setup instructions</a>' : `Save your changes and run <code>java ${name}.java</code> in the file’s folder with JDK 11 or newer.`}</aside>
    <h3>Quick check</h3><p id="question"></p>
    <div id="answers"></div><p role="status" id="feedback"></p>
    <a class="go" href="#${n===7?'lessons':n+1}">${n===7?'Review course':'Next lesson'} →</a>
    ${n===7 && !sql && !spring?'<p><a href="docs/">Run the exception and file-reading lab ↗</a></p>':''}`;
  $('#code').textContent=code;
  $('#out').textContent=output;
  $('#question').textContent=question;
  choices.forEach((choice,i)=>{
    const button=document.createElement('button');
    button.textContent=choice;
    button.onclick=()=>{
      if (i!==answer) {
        $('#feedback').textContent='Try again. '+why;
        return;
      }
      done.add(n);
      try {localStorage[progressKey]=JSON.stringify([...done])} catch {}
      $('#feedback').textContent='Correct! '+why+(done.size===7?' You completed all seven lessons!':'');
    };
    $('#answers').append(button);
  });
  window.scrollTo(0,0);
}
window.onhashchange=render;
render();
