import { createRouter, createWebHistory } from "vue-router";
import { useCheckoutStore } from "@/stores/checkout";
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "Welcome",
      components: {
        default: () => import("../views/Welcome.vue"),
      },
    },
    {
      path: "/login",
      name: "Setup",
      components: {
        default: () => import("../views/Setup.vue"),
      },
    },
    {
      path: "/otp",
      name: "Otp",
      components: {
        default: () => import("../views/Otp.vue"),
      },
    },
    {
      path: "/dine-in-options",
      name: "Dine In Options",
      components: {
        default: () => import("../views/Default.vue"),
      },
    },
    {
      path: "/home",
      name: "Home",
      components: {
        default: () => import("../views/Home.vue"),
      },
    },
    {
      path: "/cart",
      name: "Cart",
      components: {
        default: () => import("../views/Cart.vue"),
      },
    },
    {
      path: "/table",
      name: "Table",
      components: {
        default: () => import("../views/Table.vue"),
      },
    },
    {
      path: "/payment",
      name: "Payment",
      components: {
        default: () => import("../views/Payment.vue"),
      },
    },
    {
      path: "/thankyou",
      name: "Thank You",
      components: {
        default: () => import("../views/ThankYou.vue"),
      },
    },
  ],
});

router.beforeEach(async (to, from, next) => {
  const checkoutStore = useCheckoutStore();
  checkoutStore.loadCartFromStorage();
  next();
});

export default router;
