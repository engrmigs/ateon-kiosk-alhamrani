<template>
  <div>
    <div class="hidden-text">
      <input type="number" id="myInput" autofocus v-model="test" />
    </div>
    <div class="container" ref="container">
      <input
        @click="focusInput"
        class="input"
        style="gap: 5px"
        :class="{ 'error-input': error }"
        v-for="(digitInput, index) in otpLength"
        :key="index"
        ref="otpInput"
        v-model="otpArray[index]"
        readonly
        type="number"
      />
    </div>
  </div>
</template>
<script>
import { Keyboard } from "@capacitor/keyboard";
export default {
  data() {
    return {
      otpArray: [],
      joinedValue: "",
      test: "",
    };
  },
  props: {
    otpLength: {
      type: Number,
      default: 6,
    },
    errorOtp: {
      type: Boolean,
      default: false,
    },
    clearOtp: {
      type: Boolean,
      default: false,
    },
  },

  watch: {
    clearOtp(val) {
      if (val) {
        this.otpArray = [];
        this.$emit("otp-complete", "");
      }
    },
    otpArray: {
      handler(val) {
        this.joinedValue = val.join("");
        if (this.joinedValue.length === this.otpLength) {
          this.$emit("otp-complete", this.joinedValue);
        }
      },
      deep: true,
    },
  },

  computed: {
    error() {
      return this.errorOtp;
    },
  },

  mounted() {
    document.addEventListener("input", this.keydown);
  },

  beforeUnmount() {
    document.removeEventListener("input", this.keydown);
  },

  methods: {
    keydown(event) {
      // this.$emit('resetOtpError')

      const inputType = event.inputType;

      if (inputType === "deleteContentBackward") {
        if (this.error) this.$emit("resetOtpError");
        console.log("this.test", this.test);
        this.otpArray.pop();
        this.test = this.otpArray.join("");
        console.log("this.otparr", this.otpArray);
      }

      if (inputType === "insertText") {
        if (this.error) this.$emit("resetOtpError");
        if (isNaN(Number(event.data))) {
        } else {
          console.log("test", this.test);
          if (this.otpArray.length < 6) {
            this.otpArray.push(event.data);
          }

          this.test = this.otpArray.join("");
          console.log("this.otpArray", this.otpArray);
        }
      }

      if (this.otpLength) {
        this.joinedValue = this.otpArray.join("");

        if (this.joinedValue.length === this.otpLength) {
          this.$emit("otp-complete", this.joinedValue);
          Keyboard.hide();
        } else {
          this.$emit("otp-complete", "");
        }
      }
    },
    focusInput() {
      document.getElementById("myInput").focus();
    },
  },
};
</script>
<style lang="scss" scoped>
.container {
  display: flex;
  gap: 1rem;
  margin: 1rem auto;
  width: 80%;
  justify-content: center;
}

.input {
  outline: none;
  width: 2.1rem;
  display: flex;
  justify-content: center;
  padding: 0px;
  /* margin-right: 1rem; */
  color: inherit;
  border: 1px solid #8f8f8f;
  border-radius: 8px;
  padding: 1rem;
  padding-right: 0;
  font-family: inherit;
  font-size: 15px;
  font-weight: 700;
  line-height: 20px;
  appearance: none;
  letter-spacing: 15px;
  text-align: center;
  height: 20px;
  width: 40px;
}

.error-input {
  border-color: var(--van-red) !important;
}
/* Chrome, Safari, Edge, Opera */
input::-webkit-outer-spin-button,
input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

/* Firefox */
input[type="number"] {
  -moz-appearance: textfield;
}

@media screen and (max-width: 400px) {
  .input {
    outline: none;
    width: 2.1rem;
    display: flex;
    justify-content: center;
    padding: 0px;
    /* margin-right: 1rem; */
    margin-right: 0.5rem;
    color: inherit;
    border: 1px solid #8f8f8f;
    border-radius: 8px;
    padding: 1rem;
    padding-right: 0;
    font-family: inherit;
    font-size: 15px;
    font-weight: 700;
    line-height: 20px;
    appearance: none;
    letter-spacing: 15px;
    text-align: center;
    height: 20px;
    // width: 40px;
  }
  .input:focus {
    border: 2px solid #222222;
  }
}
.hidden-text {
  opacity: 0 !important;
  // filter: alpha(opacity = 0) !important;
  // width: 0 !important;
  overflow: hidden !important;
  font-size: 1px;
}

/* Tablet */
@media screen and (min-width: 600px) and (max-width: 1079px) {
  .container {
    gap: 1.2rem;
    margin: 1.5rem auto;
    width: 70%;
  }

  .input {
    width: 3rem;
    padding: 1.5rem;
    padding-right: 0.5rem;
    font-size: 1.2rem;
    letter-spacing: 1.2rem;
    border-radius: 10px;
    height: 25px;
  }
}

/* Desktop */
@media screen and (min-width: 1080px) {
  .input {
    outline: none;
    width: 4.7rem;
    display: flex;
    justify-content: center;
    padding: 0px;
    /* margin-right: 1rem; */
    color: inherit;
    border: 1px solid #8f8f8f;
    border-radius: 8px;
    padding: 3rem 2.2rem;
    padding-right: 1rem;
    font-family: inherit;
    font-size: 2rem;
    font-weight: 700;
    line-height: 20px;
    appearance: none;
    letter-spacing: 15px;
    text-align: center;
    height: 20px;
  }
}
</style>
