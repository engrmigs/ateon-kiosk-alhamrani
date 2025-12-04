<template>
  <div class="cart-container fill-height">
    <TopNavigation />
    <div class="header">
      <Logo />
      <!-- <van-image :src="logo" class="logo" /> -->

      <div class="cart-body-header">
        <h1 class="cart-body__title">{{ t("cart.my order") }}</h1>
        <span class="cart-body__subtitle">{{
          diningOption.toLowerCase() == "dine in"
            ? t("default.dine in")
            : t("default.take away")
        }}</span>
      </div>
    </div>
    <div class="cart-body">
      <div class="cart-body-items">
        <div class="cart-items">
          <div
            v-for="(item, index) in cartItems"
            :key="`${item.id}-${index}`"
            class="cart-item-wrapper"
            ref="cartItemRefs"
            @touchstart="handleStart($event, index)"
            @touchmove="handleMove($event, index)"
            @touchend="handleEnd(index)"
            @mousedown="handleStart($event, index)"
            @mousemove="handleMove($event, index)"
            @mouseup="handleEnd(index)"
            @mouseleave="handleEnd(index)"
          >
            <!-- Delete Background -->
            <div class="delete-background">
              <van-image
                :src="trashIcon"
                class="delete-icon"
                @click="deleteItem(index)"
              ></van-image>
            </div>
            <!-- Cart Item -->
            <div
              class="cart-item"
              :style="{
                transform: `translateX(${swipeOffsets[index] || 0}px)`,
                transition: isDragging ? 'none' : 'transform 0.3s ease',
              }"
            >
              <div class="cart-item__product">
                <div class="cart-item__image-container">
                  <van-image
                    :src="item?.menu?.image?.thumbUrl"
                    class="cart-item__image"
                    style="flex-grow: 0"
                  ></van-image>
                </div>
                <div class="cart-item__details">
                  <div class="cart-item__detail-name">
                    {{ item.menu.name }}
                  </div>

                  <div class="cart-item__detail-price">
                    <span class="icon-saudi_riyal">&#xea;</span
                    >{{ formatAmount(item.totalPrice || 0) }}
                  </div>
                  <div
                    class="cart-item__detail-recipes"
                    v-for="(recipe, rIndex) in item.customRecipes"
                    :key="rIndex"
                  >
                    <div class="cart-item__detail-recipe">
                      {{ recipe.name }}
                    </div>
                    <div class="recipe">
                      <span class="icon-saudi_riyal">&#xea;</span
                      >{{ formatAmount(recipe.totalPrice || 0) }}
                    </div>
                  </div>
                  <div
                    class="cart-item__detail-recipes"
                    v-for="(recipe, rIndex) in item.relatedRecipes"
                    :key="rIndex"
                  >
                    <div class="cart-item__detail-recipe">
                      {{ recipe.name }}
                    </div>
                    <div class="recipe">
                      <span class="icon-saudi_riyal">&#xea;</span
                      >{{ formatAmount(recipe.totalPrice || 0) }}
                    </div>
                  </div>
                </div>
              </div>

              <div class="cart-item__buttons">
                <van-stepper
                  disable-input
                  integer
                  v-model="item.quantity"
                  @plus="updateQuantity(index, 'add')"
                  @minus="updateQuantity(index, 'remove')"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="cart-footer">
      <div class="cart-footer__details">
        <div class="cart-footer__summary">
          <div class="cart-footer__item">
            <div class="cart-footer__item_label">
              {{ t("cart.taxable sales") }}
            </div>
            <div class="cart-footer__item_value">
              <span class="icon-saudi_riyal">&#xea;</span
              >{{ formatAmount(cartSummary?.taxableSales || 0) }}
            </div>
          </div>
          <div class="cart-footer__item">
            <div class="cart-footer__item_label">
              {{ t("cart.tax amount") }}
            </div>
            <div class="cart-footer__item_value">
              <span class="icon-saudi_riyal">&#xea;</span
              >{{ formatAmount(cartSummary?.taxAmount || 0) }}
            </div>
          </div>
          <div class="cart-footer__item">
            <div class="cart-footer__item_label">
              {{ t("cart.discount amount") }}
            </div>
            <div class="cart-footer__item_value">
              <span class="icon-saudi_riyal">&#xea;</span
              >{{ formatAmount(cartSummary?.discountAmount || 0) }}
            </div>
          </div>
        </div>
      </div>

      <div class="cart-footer__actions">
        <div class="cart-footer__total">
          <div class="cart-footer__label">{{ t("home.total") }}</div>
          <div class="cart-footer__amount">
            <span class="icon-saudi_riyal">&#xea;</span
            >{{ formatAmount(cartSummary?.totalAmount || 0) }}
          </div>
        </div>
        <Button
          class="cart-footer__btn"
          :loading="checkoutLoading"
          @click="proceedToCheckout"
          >{{ t("home.checkout") }}</Button
        >
      </div>
    </div>
    <GlobalPopup
      v-model:show="showPopup"
      :message="popupMessage"
      :type="popupType"
      @confirm="showPopup = false"
    />
  </div>
</template>
<script>
import minusIcon from "@/assets/icons/minus-icon.png";
import addIcon from "@/assets/icons/add-icon.png";
import trashIcon from "@/assets/icons/delete-icon.png";
import product from "@/assets/icons/product-placeholder.png";

import CartAPI from "@/api/cart";
import { formatAmount } from "@/utility/static";

export default {
  name: "Cart",
  setup() {
    const { t, locale } = useI18n();
    const router = useRouter();

    const checkoutStore = useCheckoutStore();

    const cartAPI = new CartAPI();

    const swipeOffsets = ref({});
    const startX = ref(0);
    const startY = ref(0);
    const currentX = ref(0);
    const isDragging = ref(false);
    const dragIndex = ref(null);
    const deleteThreshold = ref(80);
    const swipeThreshold = ref(15); // Minimum distance to activate swipe
    const hasStartedSwipe = ref(false);
    const currentTime = ref(new Date());
    const timeInterval = ref(null);
    const checkoutLoading = ref(false);

    const quantity = ref(0);
    const cartItems = ref([]);

    const showPopup = ref(false);
    const popupMessage = ref("");
    const popupType = ref("");
    const cartSummary = computed(() => {
      return checkoutStore.getCartSummary();
    });

    const cartTotal = computed(() => {
      return checkoutStore.getCartTotal();
    });

    const diningOption = computed(() => {
      return checkoutStore.getOrderDetails().diningOption?.name;
    });
    const getClientX = (event) => {
      return event.type.includes("touch")
        ? event.touches[0].clientX
        : event.clientX;
    };

    const getClientY = (event) => {
      return event.type.includes("touch")
        ? event.touches[0].clientY
        : event.clientY;
    };

    const handleStart = (event, index) => {
      startX.value = getClientX(event);
      startY.value = getClientY(event);
      currentX.value = startX.value;
      isDragging.value = true;
      dragIndex.value = index;
      hasStartedSwipe.value = false;

      if (event.type === "mousedown") {
        document.addEventListener("mousemove", handleDocumentMouseMove);
        document.addEventListener("mouseup", handleDocumentMouseUp);
        // Prevent text selection on mouse down
        event.preventDefault();
      }
    };

    const handleMove = (event, index) => {
      if (!isDragging.value || dragIndex.value !== index) return;

      currentX.value = getClientX(event);
      const currentY = getClientY(event);
      const deltaX = startX.value - currentX.value;
      const deltaY = Math.abs(startY.value - currentY);

      // Check if movement is primarily horizontal and exceeds threshold
      if (
        Math.abs(deltaX) > swipeThreshold.value &&
        Math.abs(deltaX) > deltaY
      ) {
        if (!hasStartedSwipe.value) {
          hasStartedSwipe.value = true;
          closeAllSwipes(index);
          // Prevent scrolling once swipe is detected
          event.preventDefault();
        }

        if (hasStartedSwipe.value) {
          event.preventDefault();

          if (deltaX > 0) {
            const offset = Math.min(-deltaX, -deleteThreshold.value);
            swipeOffsets.value[index] = offset;
          } else {
            const offset = Math.max(-deltaX * 0.3, 0);
            swipeOffsets.value[index] = offset;
          }
        }
      }
    };

    const goBack = () => {
      router.push("/menu");
    };

    const handleEnd = (index) => {
      if (!isDragging.value || dragIndex.value !== index) return;

      isDragging.value = false;
      dragIndex.value = null;

      document.removeEventListener("mousemove", handleDocumentMouseMove);
      document.removeEventListener("mouseup", handleDocumentMouseUp);

      // Only finish swipe if we actually started swiping
      if (hasStartedSwipe.value) {
        finishSwipe(index);
      }

      hasStartedSwipe.value = false;
    };

    const handleDocumentMouseMove = (event) => {
      if (isDragging.value && dragIndex.value !== null) {
        handleMove(event, dragIndex.value);
      }
    };

    const handleDocumentMouseUp = (event) => {
      if (isDragging.value && dragIndex.value !== null) {
        handleEnd(dragIndex.value);
      }
    };

    const finishSwipe = (index) => {
      const offset = swipeOffsets.value[index] || 0;
      const threshold = deleteThreshold.value * 0.5;

      if (offset < -threshold) {
        swipeOffsets.value[index] = -deleteThreshold.value;
      } else {
        swipeOffsets.value[index] = 0;
      }
    };

    const closeAllSwipes = (exceptIndex = null) => {
      Object.keys(swipeOffsets.value).forEach((key) => {
        if (key != exceptIndex) {
          swipeOffsets.value[key] = 0;
        }
      });
    };

    const deleteItem = async (index) => {
      swipeOffsets.value[index] = -200;

      const res = await cartAPI.remove(
        "removeCartItem",
        cartItems.value[index]._id
      );

      setTimeout(() => {
        cartItems.value.splice(index, 1);
        delete swipeOffsets.value[index];

        if ([200, 201].includes(res?.status)) {
          const { data } = res?.data;
          checkoutStore.saveCartItems([]);
          checkoutStore.saveCartItems(data?.menuItems || []);

          checkoutStore.saveCartSummary(data?.summary || {});

          const newOffsets = {};
          Object.keys(swipeOffsets.value).forEach((key) => {
            const numKey = parseInt(key);
            if (numKey > index) {
              newOffsets[numKey - 1] = swipeOffsets.value[key];
            } else if (numKey < index) {
              newOffsets[numKey] = swipeOffsets.value[key];
            }
          });
          swipeOffsets.value = newOffsets;

          if (cartItems.value.length === 0) {
            router.push("/home");
          }
        } else {
          // Handle error
          popupMessage.value =
            res?.response?.data?.data?.description || "Error deleting cart";
          popupType.value = "error";
          showPopup.value = true;
        }
      }, 150);
    };

    const updateQuantity = async (index, action) => {
      let carts = [...cartItems.value];
      if (action === "add") {
        carts[index].quantity += 1;
      } else if (action === "remove" && carts[index].quantity > 1) {
        carts[index].quantity -= 1;
      }
      cartItems.value = carts;

      let options = {
        quantity: carts[index].quantity,
      };

      if (carts[index]?.variantId) {
        options = Object.assign(options, {
          variantId: carts[index]?.variantId,
        });
      }

      //discount here

      const res = await cartAPI.touch(
        "updateCartItem",
        cartItems.value[index]._id,
        options
      );

      if ([200, 201].includes(res?.status)) {
        const { data } = res?.data;
        checkoutStore.saveCartItems(data?.menuItems || []);

        checkoutStore.saveCartSummary(data?.summary || {});
      } else {
        // Handle error

        popupMessage.value =
          res?.response?.data?.data?.description || "Error UPDATING cart";
        popupType.value = "error";
        showPopup.value = true;
      }
    };
    const proceedToCheckout = () => {
      // Use router instance
      checkoutLoading.value = true;
      setTimeout(() => {
        if (diningOption.value.toLowerCase() === "dine in") {
          router.push("/table");
        } else {
          router.push("/payment");
        }
        checkoutLoading.value = false;
      }, 1000);
    };

    // Start time interval when component mounts
    const startTimeInterval = () => {
      timeInterval.value = setInterval(() => {
        currentTime.value = new Date();
      }, 1000); // Update every second
    };

    // Stop time interval when component unmounts
    const stopTimeInterval = () => {
      if (timeInterval.value) {
        clearInterval(timeInterval.value);
        timeInterval.value = null;
      }
    };

    const checkout = () => {
      checkoutLoading.value = true;
      setTimeout(() => {
        router.push("/table");
      }, 1500);
    };

    onBeforeUnmount(() => {
      document.removeEventListener("mousemove", handleDocumentMouseMove);
      document.removeEventListener("mouseup", handleDocumentMouseUp);
      stopTimeInterval();
    });

    onMounted(() => {
      checkoutStore.loadCartFromStorage();

      cartItems.value = checkoutStore.getCartItems();
    });

    return {
      t,
      swipeOffsets,
      startX,
      currentX,
      isDragging,
      dragIndex,
      deleteThreshold,
      cartItems,
      cartTotal,
      handleStart,
      handleMove,
      handleEnd,
      proceedToCheckout,
      goBack,
      updateQuantity,
      deleteItem,
      product,
      minusIcon,
      addIcon,
      trashIcon,
      formatAmount,
      diningOption,
      cartSummary,
      showPopup,
      popupMessage,
      popupType,
    };
  },
};
</script>
<style src="@/assets/scss/cart.scss" lang="scss" scoped></style>
