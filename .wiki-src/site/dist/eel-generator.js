(() => {
  const root=document.getElementById('fish-directory');
  if(!root) return;
  const rows=[...root.querySelectorAll('tbody tr')];
  const selector=document.getElementById('fish-select');
  const badge=document.getElementById('fish-badge');
  const benefit=document.getElementById('fish-benefit');
  const input=document.getElementById('fish-query');
  const count=document.getElementById('fish-count');
  const normal=s=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,'');
  function highlight(row) {
    if (!row) return;
    rows.forEach(r=>r.classList.toggle('fish-active',r===row));
    selector.value=row.dataset.index;
    badge.src=row.querySelector('img').src;
    badge.alt=row.cells[1].innerText;
    benefit.textContent=row.cells[2].textContent;
  }
  function filter() {
    const word=normal(input.value);
    const code=word.replace(/^type|^第|型号$|型$/g,'');
    const numeric=/^\d+$/.test(code);
    const numeral=/^[ivxl]+$/.test(code);
    const found=rows.filter(row=>{
      const {index,roman,names}=row.dataset;
      const match=numeric ? Number(code)===Number(index) : numeral ? normal(roman)===code :
        normal(names+' '+row.cells[2].textContent).includes(word);
      row.hidden=!match;
      return match;
    });
    count.textContent=found.length+' / '+rows.length;
    document.getElementById('fish-empty').hidden=!!found.length;
    if (word && found.length) highlight(found[0]);
  }
  function fromHash() {
    const row=rows.find(r=>'#'+r.id===location.hash);
    if (!row) return;
    if (row.hidden) { input.value='';filter() }
    highlight(row);
  }
  function choose(row) {
    if(row.hidden){input.value='';filter()}
    highlight(row);
    history.replaceState(null,'','#'+row.id);
  }
  input.addEventListener('input',filter);
  document.getElementById('fish-reset').addEventListener('click',()=>{
    input.value='';filter();input.focus();
  });
  selector.addEventListener('change',()=>choose(rows[selector.selectedIndex]));
  root.addEventListener('click',e=>{
    const row=e.target.closest('tr[data-index]');
    if(row)choose(row);
  });
  window.addEventListener('hashchange',fromHash);
  root.querySelector('.eel-search').hidden=false;
  highlight(rows[0]);fromHash();
})();
