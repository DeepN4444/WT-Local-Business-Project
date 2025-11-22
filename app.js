// client/js/app.js
const storageKey = 'localbiz_businesses';

function loadBusinesses(){
  const raw = localStorage.getItem(storageKey);
  if(!raw){
    // seed with example data
    const seed = [
      {id:1,name:"Café Aroma",category:"Cafe",address:"88 Central Ave",phone:"+91 99887 66554",rating:4.7,img:"https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=60"},
      {id:2,name:"Green Grocery",category:"Grocery",address:"5 Station Street",phone:"+91 91234 56789",rating:4.2,img:"https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=60"}
    ];
    localStorage.setItem(storageKey, JSON.stringify(seed));
    return seed;
  }
  try{
    return JSON.parse(raw);
  }catch(e){
    console.error('Failed parse', e);
    return [];
  }
}

function saveBusinesses(list){
  localStorage.setItem(storageKey, JSON.stringify(list));
}

function render(list){
  const container = document.getElementById('cards');
  if(list.length===0){
    container.innerHTML = '<p class="text-muted">No businesses found.</p>';
    return;
  }
  container.innerHTML = list.map(b => `
    <div class="col-md-6 col-lg-4">
      <div class="card h-100 shadow-sm">
        <img src="${b.img}" class="card-img-top" alt="${b.name}">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${b.name}</h5>
          <p class="meta mb-1">${b.category} • ${b.address}</p>
          <p class="mb-2">Rating: <strong>${b.rating}</strong></p>
          <div class="mt-auto d-flex justify-content-between">
            <a href="tel:${b.phone.replace(/\s+/g,'')}" class="btn btn-outline-primary btn-sm">Call</a>
            <a href="https://www.google.com/search?q=${encodeURIComponent(b.name+' '+b.address)}" target="_blank" class="btn btn-primary btn-sm">View</a>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

document.addEventListener('DOMContentLoaded', ()=>{
  let businesses = loadBusinesses();
  render(businesses);

  const search = document.getElementById('search');
  search.addEventListener('input', ()=>{
    const q = search.value.toLowerCase().trim();
    const filtered = businesses.filter(b=>{
      return b.name.toLowerCase().includes(q) || b.category.toLowerCase().includes(q) || b.address.toLowerCase().includes(q);
    });
    render(filtered);
  });

  document.getElementById('year').textContent = new Date().getFullYear();
});
