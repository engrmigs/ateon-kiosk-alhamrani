import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useCheckoutStore = defineStore("checkout", () => {
  // Cart items
  const cartItems = ref([]);

  // Cart summary

  const token = ref(null);
  const cartSummary = ref({
    totalAmount: 0,
    discountAmount: 0,
    taxableSales: 0,
    taxAmount: 0,
    subtotal: 0,
  });

  // Order details
  const orderDetails = ref({
    tableNumber: null,
    diningOption: "",
  });

  //qr

  const qr = ref(null);

  const credentials = ref(null);

  const kioskInfo = ref(null);
  // Computed properties
  const itemCount = computed(() => {
    return cartItems.value.reduce((total, item) => total + item.quantity, 0);
  });

  const cartTotal = computed(() => {
    return cartItems.value.reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0);
  });

  const isEmpty = computed(() => {
    return cartItems.value.length === 0;
  });

  // Actions
  const addToCart = (product) => {
    cartItems.value.push(product);
    // Save to localStorage
    saveCartToStorage();
  };

  const updateCart = (product) => {
    const index = cartItems.value.findIndex((item) => {
      if (item.id === product.id) {
        return true;
      }
      return false;
    });

    if (index > -1) {
      cartItems.value[index] = product;
      saveCartToStorage();
    }
  };
  const removeFromCart = (productId, variants = null) => {
    const index = cartItems.value.findIndex((item) => {
      if (item.id === productId) {
        if (variants && item.variants) {
          return JSON.stringify(item.variants) === JSON.stringify(variants);
        }
        return !variants && !item.variants;
      }
      return false;
    });

    if (index > -1) {
      cartItems.value.splice(index, 1);
      saveCartToStorage();
    }
  };

  const clearCart = () => {
    cartItems.value = [];
    cartSummary.value = {
      totalAmount: 0,
      discountAmount: 0,
      taxableSales: 0,
      taxAmount: 0,
      subtotal: 0,
    };
    localStorage.removeItem("cartItems");
    localStorage.removeItem("cartSummary");
  };

  const clearAll = () => {
    clearCart();
    token.value = null;

    orderDetails.value = {
      tableNumber: null,
      diningOption: "",
    };

    localStorage.removeItem("token");
    localStorage.removeItem("orderDetails");
    localStorage.removeItem("qr");
  };

  const clearCredentials = () => {
    credentials.value = null;
    localStorage.removeItem("credentials");
  };
  const saveCartItems = (items) => {
    cartItems.value = items;
    saveCartToStorage();
  };

  const saveCartSummary = (summary) => {
    cartSummary.value = summary;
    localStorage.setItem("cartSummary", JSON.stringify(cartSummary.value));
  };

  const saveToken = (tkn) => {
    token.value = tkn;
    localStorage.setItem("token", JSON.stringify(token.value));
  };

  const saveOrderDetails = (details) => {
    orderDetails.value = { ...orderDetails.value, ...details };
    localStorage.setItem("orderDetails", JSON.stringify(orderDetails.value));
  };

  const saveQr = (qrCode) => {
    qr.value = qrCode;
    localStorage.setItem("qr", JSON.stringify(qr.value));
  };

  const saveCredentials = (value) => {
    credentials.value = value;
    localStorage.setItem("credentials", JSON.stringify(credentials.value));
  };

  const saveKioskInfo = (value) => {
    kioskInfo.value = value;
    localStorage.setItem("kioskInfo", JSON.stringify(kioskInfo.value));
  };

  const saveCartToStorage = () => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems.value));
  };

  const loadCartFromStorage = () => {
    try {
      const savedCredentials = localStorage.getItem("credentials");
      if (savedCredentials) {
        credentials.value = JSON.parse(savedCredentials);
      }
      const savedKioskInfo = localStorage.getItem("kioskInfo");
      if (savedKioskInfo) {
        kioskInfo.value = JSON.parse(savedKioskInfo);
      }
      const savedQr = localStorage.getItem("qr");
      if (savedQr) {
        qr.value = JSON.parse(savedQr);
      }
      const savedToken = localStorage.getItem("token");
      if (savedToken) {
        token.value = JSON.parse(savedToken);
      }
      const savedItems = localStorage.getItem("cartItems");
      if (savedItems) {
        cartItems.value = JSON.parse(savedItems);
      }

      const savedSummary = localStorage.getItem("cartSummary");
      if (savedSummary) {
        cartSummary.value = JSON.parse(savedSummary);
      }

      const savedOrderDetails = localStorage.getItem("orderDetails");
      if (savedOrderDetails) {
        orderDetails.value = JSON.parse(savedOrderDetails);
      }
    } catch (error) {
      console.error("Error loading cart from storage:", error);
      clearCart();
    }
  };

  // Getters for compatibility with existing code
  const getToken = () => token.value;
  const getCartItems = () => cartItems.value;
  const getCartSummary = () => cartSummary.value;
  const getOrderDetails = () => orderDetails.value;
  const getQr = () => qr.value;
  const getCredentials = () => credentials.value;
  const getKioskInfo = () => kioskInfo.value;
  const getProjectInfo = () => {
    if (kioskInfo.value && kioskInfo.value.projectDetails) {
      return kioskInfo.value.projectDetails;
    }
  };
  const getCartTotal = () =>
    cartItems.value.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    ); // Calculate totals with tax
  const calculateTotals = (taxRate = 0.15) => {
    const subtotal = cartTotal.value;
    const taxAmount = subtotal * taxRate;
    const totalAmount = subtotal + taxAmount;

    const summary = {
      subtotal,
      taxableSales: subtotal,
      taxAmount,
      discountAmount: cartSummary.value.discountAmount || 0,
      totalAmount: totalAmount - (cartSummary.value.discountAmount || 0),
    };

    saveCartSummary(summary);
    return summary;
  };

  // Set table number for dine-in orders
  const setTableNumber = (tableNumber) => {
    orderDetails.value.tableNumber = tableNumber;
    saveOrderDetails(orderDetails.value);
  };

  // Set dining option
  const setDiningOption = (option) => {
    orderDetails.value.diningOption = option;
    if (option.name != "Dine In") {
      orderDetails.value.tableNumber = null;
    }
    saveOrderDetails(orderDetails.value);
  };

  return {
    // State
    token,
    cartItems,
    cartSummary,
    orderDetails,
    qr,
    // Computed
    itemCount,
    cartTotal,
    isEmpty,
    credentials,
    kioskInfo,
    // Actions
    addToCart,
    removeFromCart,
    clearCart,
    clearCredentials,
    clearAll,
    saveToken,
    saveQr,
    saveCartItems,
    saveCartSummary,
    saveOrderDetails,
    saveCredentials,
    saveKioskInfo,
    loadCartFromStorage,
    calculateTotals,
    setTableNumber,
    setDiningOption,

    updateCart,
    // Getters (for compatibility)
    getToken,
    getQr,
    getCartTotal,
    getCartItems,
    getCartSummary,
    getOrderDetails,
    getCredentials,
    getKioskInfo,
    getProjectInfo,
  };
});
