<template>
  <van-image :src="projectInfo.logoUrl" :class="hasNoClass ? '' : 'logo'" />
</template>

<script>
import logo from "@/assets/icons/ateon-logo.png";
export default {
  name: "Logo",

  props: {
    hasNoClass: {
      type: Boolean,
      default: false,
    },
  },
  setup() {
    const checkoutStore = useCheckoutStore();

    const projectInfo = ref({
      logoUrl: logo,
      name: "Ateon",
    });

    onMounted(() => {
      projectInfo.value = checkoutStore.getProjectInfo();
    });

    return {
      logo,
      projectInfo,
    };
  },
};
</script>

<style scoped>

</style>
