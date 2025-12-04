<template>
  <van-popup
    v-model:show="show"
    position="center"
    :style="{
      padding: '2rem',
      width: '80vw',
      maxWidth: '400px',
      textAlign: 'center',
    }"
    round
  >
    <div class="global-popup__icon" v-if="type === 'error'">
      <van-icon name="close" />
    </div>
    <div class="global-popup__icon" v-else-if="type === 'confirm'">
      <van-icon name="check" />
    </div>
    <div class="global-popup__message">{{ message }}</div>
    <div class="global-popup__actions" v-if="type === 'confirm'">
      <Button @click="onConfirm" type="primary" block>{{ confirmText }}</Button>
      <Button @click="onClose" type="secondary" block>{{ cancelText }}</Button>
    </div>
    <div class="global-popup__actions" v-else>
      <Button @click="onClose" type="primary" block>OK</Button>
    </div>
  </van-popup>
</template>

<script setup>
import { ref, watch } from "vue";
import Button from "@/components/Button.vue";

const props = defineProps({
  show: Boolean,
  message: String,
  type: { type: String, default: "error" }, // 'error' or 'confirm'
  confirmText: { type: String, default: "OK" },
  cancelText: { type: String, default: "Cancel" },
});
const emit = defineEmits(["update:show", "confirm", "cancel"]);

const show = ref(props.show);

watch(
  () => props.show,
  (val) => (show.value = val)
);

const onClose = () => {
  show.value = false;
  emit("update:show", false);
  emit("cancel");
};

const onConfirm = () => {
  show.value = false;
  emit("update:show", false);
  emit("confirm");
};
</script>

<style scoped>
.global-popup__icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}
.global-popup__message {
  font-size: 1.2rem;
  margin-bottom: 1.5rem;
}
.global-popup__actions {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
</style>
