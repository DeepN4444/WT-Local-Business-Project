// admin/js/admin.js
const storageKey = 'localbiz_businesses';
const adminCred = {user:'admin', pass:'admin123'};

function loadBusinesses(){
  const raw = localStorage.getItem(storageKey);
  if(!raw) return [];
  try{ return JSON.parse(raw); }catch(e){ return []; }
}
function saveBusinesses(list){ localStorage.setItem(storageKey, JSON.stringify(list)); }

document.addEventListener('DOMContentLoaded', ()=>{

  // LOGIN PAGE handling
  const loginForm = document.getElementById('loginForm');
  if(loginForm){
    loginForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      const u = document.getElementById('username').value.trim();
      const p = document.getElementById('password').value;
      const alertBox = document.getElementById('loginAlert');
      if(u===adminCred.user && p===adminCred.pass){
        // set simple flag for demo (not secure)
        sessionStorage.setItem('localbiz_admin','1');
        location.href = 'dashboard.html';
      }else{
        alertBox.innerHTML = '<div class="alert alert-danger">Invalid credentials. Use <strong>admin/admin123</strong> (demo).</div>';
      }
    });
    return;
  }

  // DASHBOARD page logic
  if(!sessionStorage.getItem('localbiz_admin')){
    // redirect to login if not 'logged in'
    location.href = 'login.html';
    return;
  }

  const tableBody = document.querySelector('#bizTable tbody');

  function refreshTable(){
    const list = loadBusinesses();
    if(!tableBody) return;
    tableBody.innerHTML = list.map(b=>`
      <tr>
        <td>${b.name}</td>
        <td>${b.category}</td>
        <td>${b.address}</td>
        <td>${b.phone}</td>
        <td>${b.rating}</td>
        <td class="table-actions">
          <button class="btn btn-sm btn-warning" data-id="${b.id}" data-action="edit">Edit</button>
          <button class="btn btn-sm btn-danger" data-id="${b.id}" data-action="delete">Delete</button>
        </td>
      </tr>
    `).join('');
  }

  refreshTable();

  // Add form
  const addForm = document.getElementById('addForm');
  addForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    const list = loadBusinesses();
    const id = Date.now();
    const item = {
      id,
      name: document.getElementById('add_name').value.trim(),
      category: document.getElementById('add_category').value.trim(),
      address: document.getElementById('add_address').value.trim(),
      phone: document.getElementById('add_phone').value.trim(),
      img: document.getElementById('add_img').value.trim() || 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=60',
      rating: parseFloat(document.getElementById('add_rating').value) || 0
    };
    list.push(item);
    saveBusinesses(list);
    // close modal
    const addModal = bootstrap.Modal.getInstance(document.getElementById('addModal'));
    addModal.hide();
    addForm.reset();
    refreshTable();
  });

  // Table actions (edit/delete)
  tableBody.addEventListener('click', (e)=>{
    const btn = e.target.closest('button');
    if(!btn) return;
    const id = parseInt(btn.dataset.id);
    const action = btn.dataset.action;
    if(action==='delete'){
      if(!confirm('Delete this business?')) return;
      let list = loadBusinesses();
      list = list.filter(x=>x.id!==id);
      saveBusinesses(list);
      refreshTable();
    }else if(action==='edit'){
      const list = loadBusinesses();
      const item = list.find(x=>x.id===id);
      if(!item) return;
      document.getElementById('edit_id').value = item.id;
      document.getElementById('edit_name').value = item.name;
      document.getElementById('edit_category').value = item.category;
      document.getElementById('edit_address').value = item.address;
      document.getElementById('edit_phone').value = item.phone;
      document.getElementById('edit_img').value = item.img;
      document.getElementById('edit_rating').value = item.rating;
      const modal = new bootstrap.Modal(document.getElementById('editModal'));
      modal.show();
    }
  });

  // Edit form save
  const editForm = document.getElementById('editForm');
  editForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    const id = parseInt(document.getElementById('edit_id').value);
    const list = loadBusinesses();
    const idx = list.findIndex(x=>x.id===id);
    if(idx===-1) return;
    list[idx].name = document.getElementById('edit_name').value.trim();
    list[idx].category = document.getElementById('edit_category').value.trim();
    list[idx].address = document.getElementById('edit_address').value.trim();
    list[idx].phone = document.getElementById('edit_phone').value.trim();
    list[idx].img = document.getElementById('edit_img').value.trim() || list[idx].img;
    list[idx].rating = parseFloat(document.getElementById('edit_rating').value) || list[idx].rating;
    saveBusinesses(list);
    const editModal = bootstrap.Modal.getInstance(document.getElementById('editModal'));
    editModal.hide();
    refreshTable();
  });

});
