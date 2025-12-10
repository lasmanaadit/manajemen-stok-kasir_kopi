// Utility functions

export const formatCurrency = (amount) => {
  if (typeof amount !== 'number') {
    amount = parseFloat(amount) || 0;
  }
  return 'Rp ' + amount.toLocaleString('id-ID');
};

export const generateOrderNumber = () => {
  const timestamp = Date.now().toString();
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `#COFF-${timestamp.slice(-6)}-${random}`;
};

export const calculateTax = (subtotal, taxRate = 0.1) => {
  return Math.round(subtotal * taxRate);
};

export const getStockStatus = (quantity, minQuantity = 5) => {
  if (quantity === 0) {
    return { status: 'critical', text: 'Habis', class: 'status-critical' };
  }
  if (quantity <= minQuantity) {
    return { status: 'critical', text: 'Kritis', class: 'status-critical' };
  }
  if (quantity <= minQuantity * 2) {
    return { status: 'low', text: 'Hampir Habis', class: 'status-low' };
  }
  return { status: 'available', text: 'Tersedia', class: 'status-available' };
};

export const validateForm = (formData, requiredFields) => {
  const errors = {};
  
  requiredFields.forEach(field => {
    if (!formData[field] || formData[field].toString().trim() === '') {
      errors[field] = 'Field ini wajib diisi';
    }
  });
  
  return errors;
};

export const getCurrentDate = () => {
  const now = new Date();
  return now.toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

export const getCurrentTime = () => {
  const now = new Date();
  return now.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
};