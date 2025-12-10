// Service untuk mengelola data di localStorage

// Menu Data Functions
export const getMenuData = () => {
    const data = localStorage.getItem('coffeeShopMenu');
    if (data) {
      return JSON.parse(data);
    }
    
    // Default data jika tidak ada
    const defaultData = [
      {
        id: 1,
        name: 'Espresso',
        category: 'espresso',
        price: 25000,
        description: 'Kopi murni yang diseduh dengan tekanan tinggi',
        preparationTime: 5,
        stock: 45,
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&h=300&fit=crop&crop=center'
      },
      {
        id: 2,
        name: 'Cappuccino',
        category: 'latte',
        price: 32000,
        description: 'Perpaduan sempurna espresso, susu steamed, dan busa susu',
        preparationTime: 7,
        stock: 38,
        image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop&crop=center'
      },
      {
        id: 3,
        name: 'Cafe Latte',
        category: 'latte',
        price: 30000,
        description: 'Espresso dengan lebih banyak susu steamed dan sedikit busa susu',
        preparationTime: 6,
        stock: 42,
        image: 'https://images.unsplash.com/photo-1561047029-3000c68339ca?w=400&h=300&fit=crop&crop=center'
      }
    ];
    
    localStorage.setItem('coffeeShopMenu', JSON.stringify(defaultData));
    return defaultData;
  };
  
  export const addMenuData = (menu) => {
    const data = getMenuData();
    data.push(menu);
    localStorage.setItem('coffeeShopMenu', JSON.stringify(data));
  };
  
  export const updateMenuItem = (id, updates) => {
    const data = getMenuData();
    const updatedData = data.map(item => 
      item.id === id ? { ...item, ...updates } : item
    );
    localStorage.setItem('coffeeShopMenu', JSON.stringify(updatedData));
  };
  
  export const deleteMenuItem = (id) => {
    const data = getMenuData();
    const filteredData = data.filter(item => item.id !== id);
    localStorage.setItem('coffeeShopMenu', JSON.stringify(filteredData));
  };
  
  // Stock Data Functions
  export const getStockData = () => {
    const data = localStorage.getItem('coffeeShopStock');
    if (data) {
      return JSON.parse(data);
    }
    
    // Default data jika tidak ada
    const defaultData = [
      { 
        id: 1, 
        name: "Kopi Arabika", 
        category: "biji kopi", 
        quantity: 10, 
        unit: "Unit",
        code: "KA001",
        supplier: "Supplier A",
        location: "Rak A1"
      },
      { 
        id: 2, 
        name: "Kopi Robusta", 
        category: "biji kopi", 
        quantity: 9, 
        unit: "Unit",
        code: "KR002",
        supplier: "Supplier B",
        location: "Rak A1"
      },
      { 
        id: 3, 
        name: "Susu Full Cream", 
        category: "susu", 
        quantity: 9, 
        unit: "Unit",
        code: "SF003",
        supplier: "Supplier C",
        location: "Lemari Dingin"
      }
    ];
    
    localStorage.setItem('coffeeShopStock', JSON.stringify(defaultData));
    return defaultData;
  };
  
  export const addStockData = (stock) => {
    const data = getStockData();
    data.push(stock);
    localStorage.setItem('coffeeShopStock', JSON.stringify(data));
  };
  
  export const updateStockItem = (id, updates) => {
    const data = getStockData();
    const updatedData = data.map(item => 
      item.id === id ? { ...item, ...updates } : item
    );
    localStorage.setItem('coffeeShopStock', JSON.stringify(updatedData));
  };
  
  export const deleteStockItem = (id) => {
    const data = getStockData();
    const filteredData = data.filter(item => item.id !== id);
    localStorage.setItem('coffeeShopStock', JSON.stringify(filteredData));
  };
  
  // Transaction Data Functions
  export const getTransactionData = () => {
    const data = localStorage.getItem('coffeeShopTransactions');
    return data ? JSON.parse(data) : [];
  };
  
  export const addTransactionData = (transaction) => {
    const data = getTransactionData();
    data.push(transaction);
    localStorage.setItem('coffeeShopTransactions', JSON.stringify(data));
  };