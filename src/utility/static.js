import dayjs from "dayjs";

import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

import { Network } from "@capacitor/network";
import { showNotify } from "vant";
import { registerPlugin } from "@capacitor/core";
import { useI18n } from "vue-i18n";

dayjs.extend(utc);
dayjs.extend(timezone);

export const usernameRules = (val) =>
  /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(
    val
  );

export const alphaNumeric = (val) => {
  let text = val.replace(/[\W_]+/g, " ");

  return text;
};
export const formatAmount = (amount, isDisabled = 0) => {
  //
  let decimal = 2;
  let lang = window.localStorage.getItem("lang");
  const fixedNumber = amount.toFixed(decimal);
  const parts = fixedNumber.split(".");

  const integerPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  let formattednumber = integerPart + "." + parts[1];

  return formattednumber;
};

export const formatCAmount = (amount, decimal = 2) => {
  const fixedNumber = amount.toFixed(decimal);
  const parts = fixedNumber.split(".");

  const integerPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  let formattednumber = integerPart + "." + parts[1];

  return formattednumber;
};

export const formatObject = (obj) => {
  return Object.entries(obj)
    .map(([key, value]) => `${key}: ${value}`)
    .join(", ");
};
export const ECRData = registerPlugin("ECRData");

export const CustomerScreen = registerPlugin("CustomerScreen");
export const AppData = registerPlugin("AppData");
