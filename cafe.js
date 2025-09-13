const menuItems = [
    // Quick Bites
    { name: 'Cheese Maggi', price: 50, category: 'Quick Bites', image: 'Cheese Maggi.jpg' },
    { name: 'Veg Potato Roll', price: 50, category: 'Quick Bites', image: 'https://www.dinnerladies.com.au/cdn/shop/articles/sweet_pot.jpg?v=1681078748&width=1100' },
    { name: 'Paneer Roll', price: 60, category: 'Quick Bites', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTs-GdGJvXfkGNG6xC2yGGum67POneVNd4I0w&s' },
    { name: 'Veg Roll', price: 40, category: 'Quick Bites', image: 'https://wbcdn.in/assets/img/uploads/mywb/uploads/img_7da6ad49d67349e5fe81ba0df42255eaf7cdb929.jpg' },
    { name: 'Icr Special Plain Sandwich', price: 60, category: 'Quick Bites', image: 'https://cdn.loveandlemons.com/wp-content/uploads/2023/01/grilled-cheese-sandwich.jpg' },
  
    // Main Course
    { name: 'Malai Khofta', price: 70, category: 'Main Course', image: 'https://carveyourcraving.com/wp-content/uploads/2021/09/Best-Malai-Kofta-recipe.jpg' },
    { name: 'Paneer Bhurji', price: 80, category: 'Main Course', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSQ9DlcZN5JV6vGyGIO_vMTDu5QPBDm13Sbw&s' },
    { name: 'Mattar Paneer', price: 70, category: 'Main Course', image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/07/matar-paneer-1.jpg' },
    { name: 'Khoya Mattar Paneer', price: 80, category: 'Main Course', image: 'https://i.ytimg.com/vi/Dimy0kuZytg/sddefault.jpg' },
    { name: 'Khoya Paneer', price: 70, category: 'Main Course', image: 'https://lmbsweets.com/wp-content/uploads/2021/02/khoya-paneer.jpg' },
    { name: 'Handi Paneer', price: 70, category: 'Main Course', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQelDPolrEBK2KkFwQVpCvohXf6rZCGChlbPA&s' },
  
    // Soups
    { name: 'Manchow Soup', price: 60, category: 'Soups', image: 'https://sinfullyspicy.com/wp-content/uploads/2023/12/1200-by-1200-images-1.jpg' },
    { name: 'Vegetable Soup', price: 50, category: 'Soups', image: 'https://www.cookingclassy.com/wp-content/uploads/2014/10/vegetable-soup-7.jpg' },
    { name: 'Tomato Soup', price: 40, category: 'Soups', image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2022/11/tomato-soup-recipe.jpg' },
    { name: 'Sweet Corn Soup', price: 70, category: 'Soups', image: 'https://makeitskinnyplease.com/wp-content/uploads/2022/07/tomato-and-sweet-corn-soup-cropped.jpg' },
    { name: 'Hot And Sour Soup', price: 60, category: 'Soups', image: 'https://www.chilitochoc.com/wp-content/uploads/2021/01/chinese-hot-and-sour-soup-sq.jpg' },
  
    // Starters
    { name: 'Bhindi', price: 65, category: 'Starters', image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2022/05/bhindi-masala-recipe.jpg' },
    { name: 'Chilli Paneer', price: 80, category: 'Starters', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLL7ELazVbZPsu6A-qDZrMCtq9h6ZR8iMGMA&s' },
    { name: 'Honey Chilli Potato', price: 90, category: 'Starters', image: 'https://static.toiimg.com/thumb/52532656.cms?width=1200&height=900' },
    { name: 'Chilli Paneer Dry', price: 85, category: 'Starters', image: 'https://www.cookclickndevour.com/wp-content/uploads/2016/05/chilli-paneer-recipe-1.jpg' },
    { name: 'Paneer Patties', price: 30, category: 'Starters', image: 'https://aromaticessence.co/wp-content/uploads/2022/08/paneer_puff_featured.jpg' },
    { name: 'Cheese Paneer Patties', price: 40, category: 'Starters', image: 'https://i.ytimg.com/vi/1kWlh9qhsHU/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDDkeV2Pu9qt8GpkqG0LfaV7Yyqsw' },
  
    // Pastas
    { name: 'Macaroni Pasta', price: 70, category: 'Pastas', image: 'https://sinfullyspicy.com/wp-content/uploads/2022/06/1200-by-1200-images-1.jpg' },
    { name: 'Red Sauce Penne Pasta', price: 90, category: 'Pastas', image: 'https://www.thecountrycook.net/wp-content/uploads/2023/02/thumbnail-Penne-Pasta-with-Tomato-Sauce-scaled.jpg' },
    { name: 'White Sauce Penne Pasta', price: 100, category: 'Pastas', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqya1uX_PmdIOfJv78K2cfJwGgeiN-DCXL9w&s' },
  
    // Thalis
    { name: 'Mini Thali', price: 70, category: 'Thalis', image: 'https://assets.cntraveller.in/photos/65af464cad0a5e7cdc919e31/1:1/w_2800,h_2800,c_limit/MHT94M.jpg' },
    { name: 'Special Thali', price: 115, category: 'Thalis', image: 'https://img.etimg.com/thumb/msid-94249140,width-480,height-360,imgsize-126922,resizemode-75/pm-modis-birthday-special.jpg' },
  
    // Beverages
    { name: 'Lassi', price: 30, category: 'Beverages', image: 'https://www.sharmispassions.com/wp-content/uploads/2023/08/sweet-lassi3.jpg' },
    { name: 'Dry Fruit Lassi', price: 95, category: 'Beverages', image: 'https://cookingfromheart.com/wp-content/uploads/2022/05/Best-Dry-Fruit-Lassi.jpg' },
    { name: 'Tea', price: 10, category: 'Beverages', image: 'https://www.aicr.org/wp-content/uploads/2020/06/peppermint-tea-on-teacup-1417945.jpg' },
    { name: 'Milk', price: 30, category: 'Beverages', image: 'https://images.hindustantimes.com/rf/image_size_960x540/HT/p2/2018/08/20/Pictures/_817e905e-a446-11e8-8a41-d1a200222336.jpg' },
    { name: 'Green Tea', price: 30, category: 'Beverages', image: 'https://i.ebayimg.com/images/g/nlkAAOSwDd9i9Ppf/s-l1200.jpg' },
    { name: 'Nimbu Pani', price: 20, category: 'Beverages', image: 'https://instaserve.in/wp-content/uploads/2023/05/Nimbu-pani.jpg' }
  ];
  
  const tables = [
    'Table 1', 'Table 2', 'Table 3', 'Table 4', 'Table 5',
    'Table 6', 'Table 7', 'Table 8', 'Table 9', 'Table 10',
    'Table 11', 'Table 12', 'Table 13','Table 14', 'Table 15',
    'Table 16', 'Table 17', 'Table 18', 'Table 19','Table 20',
  ];
  
  const menuContainer = document.getElementById('menu');
  const orderList = document.getElementById('order-list');
  const tablesContainer = document.getElementById('tables');
  
  let totalOrders = 0;
  let totalSales = 0;
  let currentTable = null;
  let pendingItem = null;
  const bookedTables = new Set();
  
  function updateDashboard() {
    document.getElementById('order-count').innerText = totalOrders;
    document.getElementById('menu-count').innerText = menuItems.length;
  }
  
  function addToOrder(item) {
    pendingItem = item;
    document.getElementById('orderQuantity').value = 1;
    document.getElementById('orderPopupText').innerText = `Do you want to order ${item.name} for ₹${item.price.toFixed(2)} each?`;
    document.getElementById('orderConfirmOverlay').style.display = 'flex';
  }
  
  function confirmOrder() {
    if (!pendingItem) return;
    const quantity = parseInt(document.getElementById('orderQuantity').value) || 1;
    const subtotal = pendingItem.price * quantity;
  
    totalOrders++;
    totalSales += subtotal;
  
    const li = document.createElement('li');
    const status = document.createElement('span');
    const statusMessage = document.createElement('div');
    statusMessage.style.marginTop = '5px';
    statusMessage.style.fontWeight = 'bold';
    status.innerText = '⏳ Preparing...';
  
    li.innerHTML = `${pendingItem.name} x${quantity} - ₹${subtotal.toFixed(2)} `;
    li.appendChild(status);
    li.appendChild(statusMessage);
    orderList.appendChild(li);
  
    setTimeout(() => updateOrderStatus(li, 'Ready', status, statusMessage), 5000);
    setTimeout(() => updateOrderStatus(li, 'Served', status, statusMessage), 10000);
  
    pendingItem = null;
    updateDashboard();
    closeOrderPopup();
  }
  
  function updateOrderStatus(orderElement, statusValue, statusElement, statusMessageElement) {
    orderElement.setAttribute('data-status', statusValue);
    if (statusValue === 'Ready') {
      statusElement.innerText = '✅ Ready';
      statusMessageElement.innerText = '✅ Your order is ready!';
      statusMessageElement.style.color = 'green';
    } else if (statusValue === 'Served') {
      statusElement.innerText = '🍽️ Served';
      statusMessageElement.innerText = '';
    } else {
      statusElement.innerText = '⏳ Preparing...';
      statusMessageElement.innerText = '';
    }
  }
  
  function closeOrderPopup() {
    document.getElementById('orderConfirmOverlay').style.display = 'none';
  }
  
  function renderMenu() {
    menuItems.forEach(item => {
      const card = document.createElement('div');
      card.className = 'item-card';
      card.innerHTML = `<h4>${item.name}</h4><p>₹${item.price.toFixed(2)}</p>`;
      const btn = document.createElement('button');
      btn.textContent = 'Add Order';
      btn.onclick = () => addToOrder(item);
      card.appendChild(btn);
      menuContainer.appendChild(card);
    });
  }
  
  function showPopup(tableName) {
    currentTable = tableName;
    document.getElementById('popupText').innerText = `Do you want to book ${tableName}?`;
    document.getElementById('popupOverlay').style.display = 'flex';
  }
  
  function confirmBooking() {
    if (currentTable) { 
      alert(`${currentTable} has been booked.`);
      bookedTables.add(currentTable);
      renderTables(); // re-render to update UI
      closePopup();
    }
  }
  
  function closePopup() {
    document.getElementById('popupOverlay').style.display = 'none';
  }
  
  function renderTables() {
    tablesContainer.innerHTML = ''; // clear old
    tables.forEach(table => {
      const div = document.createElement('div');
      const isOccupied = bookedTables.has(table);
      div.className = `table-card ${isOccupied ? 'occupied' : 'available'}`;
      div.innerHTML = `
        <strong>${table}</strong><br>
        <span>${isOccupied ? 'Occupied' : 'Available'}</span><br>
        <img src="https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(table)}&size=100x100" alt="QR Code" />
      `;
      if (!isOccupied) div.onclick = () => showPopup(table);
      tablesContainer.appendChild(div);
    });
  }
  
  // Initial render
  renderMenu();
  renderTables();
  updateDashboard();
  