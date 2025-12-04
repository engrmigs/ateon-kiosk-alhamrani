<template>
  <div class="home-container fill-height">
    <!-- Content for Home view goes here -->

    <div class="container-body">
      <div class="sidebar">
        <div class="logo" @click="$router.push({ name: 'Welcome' })">
          <Logo fit="contain" hasNoClass />
        </div>
        <div class="category-container">
          <div
            class="category-item"
            v-for="cat in categories"
            :key="cat.id"
            @click="setSelectedCategory(cat)"
            :class="{
              'category-item--active':
                selectedCategory && selectedCategory._id === cat._id,
            }"
          >
            <div class="category-item__image"></div>
            <van-image
              :src="cat.imageUrl"
              width="50%"
              height="5vh"
              fit="contain"
            />
            <div class="category-item__label">{{ cat.name }}</div>
          </div>
        </div>
      </div>
      <div class="main-content" v-if="selectedCategory">
        <div class="main-category">
          <h1 class="main-category-title">
            {{
              selectedSubCategory
                ? selectedSubCategory.name
                : selectedCategory.name
            }}
          </h1>
          <LanguageSelector />
        </div>
        <!-- <div
          class="subcategory"
          v-for="sub in selectedCategory.subCategories"
          :key="sub.id"
        >
          <h2 class="subcategory-title">{{ sub.name }}</h2> -->
        <div
          class="sub-categories-grid"
          v-if="subCategories && subCategories.length"
        >
          <div
            class="sub-category-card"
            v-for="(sub, index) in subCategories"
            :key="sub._id"
            @click="setSelectedSubCategory(sub)"
          >
            <van-image
              class="item-image"
              :src="sub.imageUrl"
              width="60%"
              height="5vh"
              fit="contain"
            />
            <div class="item-name">{{ sub.name }}</div>
          </div>
        </div>
        <div class="items-grid" v-if="products && products.length">
          <div
            class="item-card"
            :class="{ 'item-unavailable': !item.isAvailable }"
            v-for="(item, index) in products"
            :key="item.id"
            @click="setSelectedProduct(item)"
          >
            <van-image
              class="item-image"
              :src="item.image?.thumbUrl"
              width="60%"
              height="5vh"
              fit="contain"
            />
            <div class="item-name">{{ item.name }}</div>
          </div>
        </div>
        <!-- </div> -->
      </div>
    </div>
    <div class="footer">
      <div class="footer-body">
        <div class="footer-body__total">
          <div class="total__label">{{ t("home.total") }}</div>
          <div class="total__amount">
            <span class="icon-saudi_riyal">&#xea;</span
            >{{ formatAmount(cartTotal) }}
          </div>
        </div>
        <div class="footer-body__actions">
          <Button
            @click="checkout"
            :disabled="cartTotal <= 0"
            block
            :loading="checkoutLoading"
            >{{ t("home.checkout") }}
            <van-badge
              v-if="cartItemsLength > 0"
              :content="cartItemsLength"
            ></van-badge
          ></Button>

          <Button @click="resetCart" type="secondary" block>{{
            t("home.start over")
          }}</Button>
        </div>
      </div>
    </div>
    <van-popup
      v-model:show="showAddToCart"
      position="bottom"
      class="add-to-cart-popup"
      :style="{ padding: '64px', height: '100%' }"
    >
      <div class="default-container">
        <div class="header">
          <Logo class="header__logo" />
          <!-- <van-image class="header__logo" :src="logo" /> -->
        </div>
        <div class="popup-content">
          <van-image
            :src="bagIcon"
            class="popup-content__icon"
            style="margin-top: 10rem"
          />
          <h1 class="popup-content__title">
            {{ t("home.item added to bag") }}
          </h1>
          <h4 class="popup-content__subtitle">
            {{ t("home.your total has been updated") }}
          </h4>
          <h3 class="popup-content__total">
            <span class="icon-saudi_riyal">&#xea;</span
            >{{ formatAmount(cartTotal) }}
          </h3>
        </div>
      </div>
    </van-popup>

    <van-popup
      v-model:show="showBottom"
      position="bottom"
      :style="{
        height:
          (addons && addons.length) || (recipes && recipes.length)
            ? '85vh'
            : '60vh',
      }"
      round
    >
      <div class="product-modal">
        <div class="product-modal__close">
          <van-icon
            name="cross"
            size="32"
            @click="showBottom = false"
            style="cursor: pointer; margin: 1rem"
          />
        </div>
        <div class="product-modal__container" v-if-="selectedProduct">
          <div class="product-modal__header">
            <van-image
              :src="selectedProduct.image.thumbUrl"
              width="30vh"
              height="20vh"
            />
            <h2 class="product-modal__title">{{ selectedProduct.name }}</h2>
            <h3 class="product-modal__price">
              <span class="icon-saudi_riyal">&#xea;</span
              >{{ formatAmount(selectedProduct.price || 0) }}
            </h3>
          </div>
          <div
            v-if="recipes && recipes.length"
            class="product-modal__variants"
            v-for="(recipe, rIndex) in recipes"
            :key="rIndex"
          >
            <div class="variant-header">
              <h3 class="variant-title">
                {{ recipe.name }}
                <span class="variant-subtitle">{{ setAttribute(recipe) }}</span>
              </h3>
            </div>
            <div class="variant-option-container">
              <swiper
                :modules="modules"
                :slides-per-view="3.5"
                :space-between="10"
                :breakpoints="{
                  600: {
                    slidesPerView: 2,
                    spaceBetween: 10,
                  },
                  768: {
                    slidesPerView: 2,
                    spaceBetween: 10,
                  },
                  1024: {
                    slidesPerView: 3,
                    spaceBetween: 20,
                  },
                }"
                class="variant-swiper"
              >
                <swiper-slide
                  v-for="(variant, vIndex) in recipe.variants"
                  :key="variant.id"
                  class="variant-slide"
                >
                  <div
                    class="variant-card"
                    :class="{
                      'variant-card--selected':
                        variantSelected[rIndex] === vIndex,
                      'variant-card--disabled': !variant.isAvailable,
                    }"
                    @click="
                      variant.isAvailable &&
                      (variantSelected[rIndex] =
                        variantSelected[rIndex] === vIndex ? null : vIndex)
                    "
                  >
                    <van-image
                      :src="variant.image?.thumbUrl"
                      class="variant-image"
                      fit="cover"
                    />
                    <div class="variant-info">
                      <div class="variant-size">
                        {{ formatObject(variant.details) }}
                      </div>
                      <div class="variant-price">
                        <span class="icon-saudi_riyal">&#xea;</span
                        >{{
                          formatAmount(variant.price || 0, !variant.isAvailable)
                        }}
                      </div>
                    </div>
                  </div>
                </swiper-slide>
              </swiper>
            </div>
          </div>
          <div class="variant-header" v-if="addons && addons.length">
            <h3 class="variant-title">{{ t("home.add ons") }}</h3>
          </div>
          <div class="variant-option-container" v-if="addons && addons.length">
            <swiper
              :modules="modules"
              :slides-per-view="3.5"
              :space-between="10"
              :breakpoints="{
                600: {
                  slidesPerView: 2,
                  spaceBetween: 10,
                },
                768: {
                  slidesPerView: 2,
                  spaceBetween: 10,
                },
                1024: {
                  slidesPerView: 3,
                  spaceBetween: 20,
                },
              }"
              class="variant-swiper"
            >
              <swiper-slide
                v-for="(addon, aIndex) in addons"
                :key="addon.id"
                class="variant-slide"
              >
                <div
                  class="variant-card"
                  :class="{
                    'variant-card--selected': addonSelected.includes(aIndex),
                    'variant-card--disabled': !addon.isAvailable,
                  }"
                  @click="
                    addon.isAvailable &&
                    (addonSelected.includes(aIndex)
                      ? (addonSelected = addonSelected.filter(
                          (i) => i !== aIndex
                        ))
                      : addonSelected.push(aIndex))
                  "
                >
                  <van-image
                    :src="addon.image?.thumbUrl"
                    class="variant-image"
                    fit="cover"
                  />
                  <div class="variant-info">
                    <div class="variant-size">
                      {{ addon.name }}
                    </div>
                    <div class="variant-price">
                      <span class="icon-saudi_riyal">&#xea;</span>
                      {{ formatAmount(addon.price || 0, !addon.isAvailable) }}
                    </div>
                  </div>
                </div>
              </swiper-slide>
            </swiper>
          </div>
          <div class="product-modal__actions">
            <div class="product-modal__summary">
              <div class="product-modal__total">
                <span class="total__amount"
                  ><span class="icon-saudi_riyal">&#xea;</span
                  >{{ formatAmount(productAmount) }}</span
                >
              </div>

              <div class="product-modal__quantity_selector">
                <van-stepper
                  disable-input
                  integer
                  v-model="selectedProduct.quantity"
                  @plus="updateQuantity"
                  @minus="updateQuantity"
                  @change="updateQuantity"
                />
              </div>
            </div>
            <Button
              class="add-to-cart"
              @click="addToCart"
              :loading="addToCartLoading"
              :disabled="disableAddToCart"
              block
              >{{ t("home.add to bag") }}</Button
            >
          </div>
        </div>
      </div>
    </van-popup>
    <GlobalPopup
      v-model:show="showPopup"
      :message="popupMessage"
      :type="popupType"
      @confirm="showPopup = false"
    />
  </div>
</template>
<script>
import Logo from "@/components/Logo.vue";
import Button from "@/components/Button.vue";
import logo from "@/assets/icons/ateon-logo.png";
import productIcon from "@/assets/icons/product-placeholder.png";
import bagIcon from "@/assets/icons/bag.png";
import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import CategoryAPI from "@/api/category";
import ProductAPI from "@/api/product";
import CartAPI from "@/api/cart";
import { useI18n } from "vue-i18n";
import { useRouter } from "vue-router";
import { computed, ref, onMounted, watch } from "vue";
import { formatAmount, formatObject } from "@/utility/static";
export default {
  name: "HomeView",
  components: {
    Logo,
    Button,
    Swiper,
    SwiperSlide,
  },
  setup() {
    const { t, locale } = useI18n();
    const router = useRouter();
    const checkoutStore = useCheckoutStore();

    const categoryAPI = new CategoryAPI();
    const productAPI = new ProductAPI();
    const cartAPI = new CartAPI();

    const cartItemsLength = computed(() =>
      checkoutStore
        .getCartItems()
        .reduce((total, item) => total + item.quantity, 0)
    );

    const cartTotal = computed(() => {
      return checkoutStore.getCartSummary()?.totalAmount || 0;
    });

    const selectedCategory = ref(null);
    const selectedSubCategory = ref(null);
    const showBottom = ref(false);
    const showProductModal = ref(false);
    const selectedProduct = ref(null);
    const checkoutLoading = ref(false);
    const addToCartLoading = ref(false);
    const showAddToCart = ref(false);

    const categories = ref([]);
    const subCategories = ref([]);
    const products = ref([]);
    const addons = ref([]);
    const recipes = ref([]);

    const productAmount = ref(0);
    const variantSelected = ref([]);
    const addonSelected = ref([]);
    const showPopup = ref(false);
    const popupMessage = ref("");
    const popupType = ref("");
    const closeProductModal = () => {
      showProductModal.value = false;
    };

    const disableAddToCart = computed(() => {
      // If there are recipes, every recipe must have a selected variant (not null/undefined)
      if (recipes.value && recipes.value.length) {
        return !(
          variantSelected.value &&
          variantSelected.value.length === recipes.value.length &&
          variantSelected.value.every((v) => v !== null && v !== undefined)
        );
      }
      // If no recipes, allow add to cart
      return false;
    });
    const updateQuantity = (value) => {
      setVariantAmount();
    };

    watch(showAddToCart, (newVal) => {
      if (newVal) {
        setTimeout(() => {
          showAddToCart.value = false;
        }, 2000);
      }
    });

    watch(showBottom, (newVal) => {
      if (!newVal) {
        // Reset arrays when popup is closed
        addons.value = [];
        recipes.value = [];
        variantSelected.value = [];
        addonSelected.value = [];
        productAmount.value = 0;
      }
    });

    watch(
      addonSelected,
      (newVal) => {
        console.log("Triggered", newVal);
        setVariantAmount();
      },
      { deep: true }
    );
    watch(
      variantSelected,
      (newVal) => {
        console.log("Triggered", newVal);
        setVariantAmount();
      },
      { deep: true }
    );

    const setSelectedCategory = (category) => {
      selectedCategory.value = category;
      console.log("selectedCategory.value", selectedCategory.value);

      if (selectedCategory.value?.children) {
        products.value = [];
        selectedSubCategory.value = null;
        subCategories.value = selectedCategory.value.children;
      } else {
        subCategories.value = [];
        selectedSubCategory.value = null;
        getProducts();
      }
      // getProducts();
    };

    const setSelectedSubCategory = (sub) => {
      selectedSubCategory.value = sub;
      getProducts();
    };
    const setSelectedProduct = async (item) => {
      selectedProduct.value = item;
      selectedProduct.value.quantity = 1;
      setVariantAmount();
      if (item?.hasRecipeVariants || item?.hasRelatedRecipes) {
        await getProductDetail();
      }

      showBottom.value = true;
    };

    const setAttribute = (recipe) => {
      let str = [];
      if (recipe?.attributes) {
        recipe?.attributes.forEach((item, index) => {
          if (locale.value == "EN") {
            str.push(item.name);
          } else {
            str.push(
              item?.nameTranslation?.[locale.value.toLowerCase()] || item.name
            );
          }
        });
        return `${t("home.choose")} ` + str.join(", ");
      } else {
        return recipe.name;
      }
    };

    const setVariantAmount = () => {
      let quantity = selectedProduct.value?.quantity || 1;
      let basePrice = selectedProduct.value?.price || 0;
      let total = basePrice * quantity;

      // Add selected variant prices
      if (recipes.value && recipes.value.length && variantSelected.value) {
        recipes.value.forEach((recipe, rIndex) => {
          const vIndex = variantSelected.value[rIndex];
          if (
            vIndex !== null &&
            vIndex !== undefined &&
            recipe.variants &&
            recipe.variants[vIndex]
          ) {
            total += (recipe.variants[vIndex].price || 0) * quantity;
          }
        });
      }

      // Add selected addon prices
      if (
        addonSelected.value &&
        addonSelected.value.length &&
        addons.value &&
        addons.value.length
      ) {
        addonSelected.value.forEach((aIndex) => {
          const addon = addons.value[aIndex];
          if (addon && addon.price) {
            total += addon.price * quantity;
          }
        });
      }

      productAmount.value = total;
    };
    const checkout = (value) => {
      checkoutLoading.value = true;

      setTimeout(() => {
        router.push("/cart");
        checkoutLoading.value = false;
      }, 1500);
    };

    const getCategories = async () => {
      const res = await categoryAPI.list("menu");

      const { data } = res?.data;
      categories.value = data;
      selectedCategory.value = data[0];

      if (selectedCategory.value?.children) {
        products.value = [];
        subCategories.value = selectedCategory.value.children;
      } else {
        subCategories.value = [];
        selectedSubCategory.value = null;
        getProducts();
      }
    };

    const getProducts = async () => {
      let options = {
        sortOrder: "asc",
        sortBy: "name",
        limit: 999,
        page: 1,
      };
      options.categoryIds =
        selectedSubCategory.value?._id || selectedCategory.value._id;
      const res = await productAPI.list("menu", options);
      console.log("product", res);
      const { data } = res?.data;
      products.value = data;

      subCategories.value = [];
    };

    const getProductDetail = async () => {
      addons.value = [];
      recipes.value = [];
      const res = await productAPI.one("getMenu", selectedProduct.value?._id);

      const { data } = res?.data;

      addons.value = data?.relatedRecipes || [];
      recipes.value = data?.recipes || [];

      let variants = [];
      recipes.value.forEach((recipe, index) => {
        variants.push(null);
      });

      variantSelected.value = variants;

      setVariantAmount();
    };
    const addToCart = async () => {
      addToCartLoading.value = true;
      let options = null;
      let addon = [];
      let recipe = [];

      options = {
        menuId: selectedProduct.value._id,
        quantity: selectedProduct.value?.quantity,
      };

      if (addonSelected.value && addonSelected.value.length) {
        addonSelected.value.forEach((item) => {
          addon.push({
            _id: addons.value[item]._id,
            quantity: selectedProduct.value?.quantity,
          });
        });
      }
      if (variantSelected.value && variantSelected.value.length) {
        variantSelected.value.forEach((item, index) => {
          recipe.push({
            _id: recipes.value[index]._id,
            variantId: recipes.value[index].variants[item]._id,
          });
        });
      }

      options = Object.assign(options, {
        relatedRecipes: addon,
        customRecipes: recipe,
      });

      console.log("options", options);
      const res = await cartAPI.save("addToCart", options);

      if ([200, 201].includes(res?.status)) {
        const { data } = res?.data;
        checkoutStore.saveCartItems(data?.menuItems || []);

        checkoutStore.saveCartSummary(data?.summary || {});
        showAddToCart.value = true;
      } else {
        // Handle error

        showPopup.value = true;
        popupType.value = "error";
        popupMessage.value = res?.response?.data?.data?.description;
      }
      variantSelected.value = [];

      recipes.value = [];
      addons.value = [];
      productAmount.value = 0;

      showBottom.value = false;
      addToCartLoading.value = false;
    };

    const resetCart = () => {
      checkoutStore.clearCart();
    };
    const onStepperChange = (delta) => {
      if (!selectedProduct.value) return;
      const newQty = (selectedProduct.value.quantity || 1) + delta;
      if (newQty < 1) return;
      selectedProduct.value.quantity = newQty;
      setVariantAmount();
    };
    onMounted(() => {
      getCategories();
    });
    return {
      t,
      locale,
      productIcon,
      logo,
      bagIcon,
      categories,
      subCategories,
      selectedCategory,
      selectedSubCategory,
      showBottom,
      showAddToCart,
      selectedProduct,
      checkoutLoading,
      addToCartLoading,
      checkout,
      setSelectedCategory,
      setSelectedSubCategory,
      formatAmount,
      formatObject,
      closeProductModal,
      setSelectedProduct,
      setAttribute,
      addToCart,
      resetCart,
      cartItemsLength,
      cartTotal,
      products,
      addons,
      recipes,
      variantSelected,
      addonSelected,
      productAmount,
      onStepperChange,
      updateQuantity,
      disableAddToCart,
      showPopup,
      popupMessage,
      popupType,
      modules: [Navigation, Pagination],
    };
  },
};
</script>
<style src="@/assets/scss/home.scss" lang="scss" scoped />

<style lang="scss" scoped>
.variant-swiper {
  width: 100% !important;
  max-width: 100%;
  padding: 20px 0;
  overflow: hidden;
  position: relative;

  :deep(.swiper) {
    width: 100% !important;
    overflow: hidden;
    margin: 0 !important;
    position: relative;
  }

  :deep(.swiper-wrapper) {
    width: 100%;
    display: flex;
    box-sizing: border-box;
  }

  :deep(.swiper-button-next),
  :deep(.swiper-button-prev) {
    color: var(--van-primary-color);
    &:after {
      font-size: 24px;
    }
  }

  :deep(.swiper-pagination-bullet-active) {
    background: var(--van-primary-color);
  }
}

:deep(.variant-slide) {
  height: auto;
  // display: flex;
  // justify-content: center;
  padding: 10px;
  // width: 100% !important;
}

.variant-card {
  background: #fff;
  border-radius: 16px;
  padding: 20px 12px;
  cursor: pointer;
  border: 2px solid transparent;
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  min-height: 250px;
  max-height: 15vh;
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }

  &--selected {
    border-color: #d9dcf6;
    background-color: #d9dcf6;
  }

  &--disabled {
    opacity: 0.5;
    cursor: not-allowed;
    &:hover {
      transform: none;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }
  }
}

.variant-image {
  height: 120px;
  border-radius: 8px;
  margin: 12px;
  background: #f5f5f5;
  overflow: hidden;
  width: 50%;
}

.variant-info {
  text-align: center;
}

.variant-size {
  font-weight: 600;
  font-size: 1.3rem;
  margin-bottom: 10px;
}

.variant-price {
  font-weight: 500;
  font-size: 1.2rem;
}

:deep(.swiper-horizontal) {
  margin: unset !important;
  padding: 0px 40px;
  width: 95vw !important;
  margin-left: -20px !important;
}

:deep(.swiper-slide) {
  box-sizing: border-box !important;
}
:deep(.swiper-slide:last-child) {
  margin-right: 10rem !important;
}

.variant-header {
  margin-bottom: 1rem;

  .variant-title {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin: 0;
    font-size: 2rem;
  }
}
</style>
