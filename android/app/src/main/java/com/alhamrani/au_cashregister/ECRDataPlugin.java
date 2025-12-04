package com.alhamrani.au_kiosk;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.AlertDialog;
import android.bluetooth.BluetoothDevice;
import android.content.ComponentName;
import android.content.Context;
import android.content.DialogInterface;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Matrix;
import android.nfc.NfcAdapter;
import android.nfc.NfcManager;
import android.os.Build;
import android.os.Bundle;
import android.util.Log;
import android.widget.Toast;

import androidx.activity.result.ActivityResult;
import androidx.annotation.NonNull;
import androidx.core.app.ActivityCompat;

import com.alhamrani.aupos_a2av1.AUServiceBT;
import com.alhamrani.aupos_a2av1.AUPOS_BT;

import com.epson.epos2.printer.PrinterStatusInfo;
import com.epson.epos2.printer.ReceiveListener;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;

import com.sdksuite.omnidriver.OmniConnection;
import com.sdksuite.omnidriver.OmniDriver;
import com.sdksuite.omnidriver.aidl.printer.Align;
import com.sdksuite.omnidriver.api.CashBox;
import com.sdksuite.omnidriver.api.OmniDriverException;
import com.sdksuite.omnidriver.api.OnPrintListener;
import com.sdksuite.omnidriver.api.Printer;

import org.json.JSONException;

import java.io.ByteArrayOutputStream;
import java.util.ArrayList;
import java.util.Base64;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Objects;
import java.util.UUID;

// import io.nearpay.sdk.Environments;
// import io.nearpay.sdk.NearPay;
// import io.nearpay.sdk.data.models.LabelField;
// import io.nearpay.sdk.data.models.TransactionReceipt;
// import io.nearpay.sdk.utils.PaymentText;
// import io.nearpay.sdk.utils.ReceiptUtilsKt;
// import io.nearpay.sdk.utils.SecondDisplayConfiguration;
// import io.nearpay.sdk.utils.enums.AuthenticationData;
// import io.nearpay.sdk.utils.enums.LogoutFailure;
// import io.nearpay.sdk.utils.enums.NetworkConfiguration;
// import io.nearpay.sdk.utils.enums.PinPosition;
// import io.nearpay.sdk.utils.enums.PurchaseFailure;
// import io.nearpay.sdk.utils.enums.RefundFailure;
// import io.nearpay.sdk.utils.enums.StatusCheckError;
// import io.nearpay.sdk.utils.enums.SupportSecondDisplay;
// import io.nearpay.sdk.utils.enums.TransactionData;
// import io.nearpay.sdk.utils.enums.UIPosition;
// import io.nearpay.sdk.utils.listeners.BitmapListener;
// import io.nearpay.sdk.utils.listeners.LogoutListener;
// import io.nearpay.sdk.utils.listeners.PurchaseListener;
// import io.nearpay.sdk.utils.listeners.RefundListener;

@CapacitorPlugin(name = "ECRData")
public class ECRDataPlugin extends Plugin implements AUServiceBT {
    private final AUPOS_BT aupos_bt = new AUPOS_BT();
    private OmniDriver mOmniDriver;
    private boolean builtInPrinterConnected;
    private com.epson.epos2.printer.Printer mPrinter = null;
    // private NearPay nearPay = null;

    private final String TAG = "ECRData";
    private String[] getRequiredPermissions() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            return new String[]{Manifest.permission.BLUETOOTH_SCAN, Manifest.permission.BLUETOOTH_CONNECT};
        } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            return new String[]{Manifest.permission.ACCESS_FINE_LOCATION};
        } else return new String[]{Manifest.permission.ACCESS_COARSE_LOCATION};
    }

    private String getRequiredPermission() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            return Manifest.permission.BLUETOOTH_CONNECT;
        } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            return Manifest.permission.ACCESS_FINE_LOCATION;
        } else return Manifest.permission.ACCESS_COARSE_LOCATION;
    }

    @SuppressLint("MissingPermission")
    private void connectPrinter() {
        List<BluetoothDevice> bluetoothDevices = aupos_bt.getPairedDevices();

        if (!bluetoothDevices.isEmpty()) {
            ArrayList<String> deviceNames = new ArrayList<String>();
            for (int i = 0 ; i < bluetoothDevices.size() ; i++) {
                deviceNames.add(bluetoothDevices.get(i).getName());
            }

            String[] selections = deviceNames.toArray(new String[0]);

            Context context = this.getContext();
            AlertDialog.Builder builder = new AlertDialog.Builder(context);
            builder.setTitle("Select an Epson TM-m30II Printer");
            builder.setItems(selections, new DialogInterface.OnClickListener() {
                @Override
                public void onClick(DialogInterface dialog, int index) {
                    BluetoothDevice bluetoothDevice =  bluetoothDevices.get(index);
                    try {
                        // only connect to TM_M30II
                        mPrinter = new com.epson.epos2.printer.Printer(com.epson.epos2.printer.Printer.TM_M30II,
                                com.epson.epos2.printer.Printer.MODEL_SOUTHASIA,
                                context);

                        toast("connecting to " + bluetoothDevice.getName());
                        mPrinter.connect("BT:"+bluetoothDevice.getAddress(), com.epson.epos2.printer.Printer.PARAM_DEFAULT);

                        mPrinter.setReceiveEventListener(new ReceiveListener() {
                            @Override
                            public void onPtrReceive(com.epson.epos2.printer.Printer printer, int i, PrinterStatusInfo printerStatusInfo, String s) {
                                Log.d("printerLog", Integer.toString(printerStatusInfo.getConnection()));
                            }
                        });
                    }
                    catch (Exception e) {
                        mPrinter = null;
                        toast("Can’t connect to the printer. Please check the power and connection cables, then try again.");
                    }
                }
            });
            builder.show();
        } else {
            toast("please enable bluetooth and pair a printer device");
        }
    }

    private void connectBluetoothPrinter() {
        if (ActivityCompat.checkSelfPermission(this.getContext(), getRequiredPermission()) != PackageManager.PERMISSION_GRANTED) {
            toast("please allow bluetooth access permission");
            ActivityCompat.requestPermissions(getActivity(), getRequiredPermissions(), 2);
        } else {
            connectPrinter();
        }
    }

    // private String initializeNearPay(Context ctx, String mobileNumber, Environments env, String locale) {
    //     //COMMENT CODE BETWEEN TAG IF NEARPAY INTEG = FALSE
    //     // return "404";
    //     NfcManager manager = (NfcManager) ctx.getSystemService(Context.NFC_SERVICE);
    //     NfcAdapter adapter = manager.getDefaultAdapter();
    //     if (adapter != null && adapter.isEnabled()) {
    //         // nfc enabled
    //         if (nearPay == null) {
    //             Locale aLocale = new Locale("ar", "SA"); // default is SA
    //             switch (locale) {
    //                 case "sa":
    //                     aLocale = new Locale("ar", "SA");
    //                     break;
    //                 case "en":
    //                     aLocale = new Locale("en", "US");
    //                     break;
    //                 case "hi":
    //                     aLocale = new Locale("hi", "IN");
    //                     break;
    //             }
    //             nearPay = new NearPay.Builder()
    //             .context(ctx)
    //             .authenticationData(new AuthenticationData.Mobile(mobileNumber))
    //             .environment(env)
    //             .locale(aLocale)
    //             .networkConfiguration(NetworkConfiguration.DEFAULT)
    //             .uiPosition(UIPosition.CENTER_BOTTOM)
    //             .supportSecondDisplay(SupportSecondDisplay.Enable)
    //             .secondDisplayConfiguration(new SecondDisplayConfiguration(UIPosition.CENTER, PinPosition.SECONDARY_SCREEN))
    //             .paymentText(new PaymentText("يرجى تمرير الطاقة", "Please tap your card"))
    //             .loadingUi(true)
    //             .build();
    //         }

    //     }else if(adapter != null && !adapter.isEnabled()){
    //         // need to enable nfc
    //         return "400";
    //     }else{
    //         // no nfc
    //         return "404";
    //     }

    //     return "200";
    // }

    @Override
    public void load() {
        aupos_bt.InitListener(this);
        mOmniDriver = OmniDriver.Companion.me(this.getContext());
        mOmniDriver.init((new OmniConnection() {
            public void onConnected() {
                builtInPrinterConnected = true;
                toast("printer connected");
            }

            public void onDisconnected(int error) {
                builtInPrinterConnected = false;
            }
        }));
    }


    @SuppressLint("MissingPermission")
    private void connect(PluginCall call, ECRData ecrData) {
        List<BluetoothDevice> bluetoothDevices = aupos_bt.getPairedDevices();

        if (!bluetoothDevices.isEmpty()) {
            ArrayList<String> deviceNames = new ArrayList<String>();
            for (int i = 0 ; i < bluetoothDevices.size() ; i++) {
                deviceNames.add(bluetoothDevices.get(i).getName());
            }

            String[] selections = deviceNames.toArray(new String[0]);

            AlertDialog.Builder builder = new AlertDialog.Builder(this.getContext());
            builder.setTitle("Select Payment Device");
            builder.setItems(selections, new DialogInterface.OnClickListener() {
                @Override
                public void onClick(DialogInterface dialog, int index) {
                    BluetoothDevice bluetoothDevice =  bluetoothDevices.get(index);
                    aupos_bt.connectToDevice(bluetoothDevice);
                }
            });
            builder.show();
        } else {
            toast("please enable bluetooth and pair a payment device");
        }
    }

    private void connectBluetooth(PluginCall call, ECRData ecrData) {
        if (ActivityCompat.checkSelfPermission(this.getContext(), getRequiredPermission()) != PackageManager.PERMISSION_GRANTED) {
            toast("please allow bluetooth access permission");
            ActivityCompat.requestPermissions(getActivity(), getRequiredPermissions(), 2);
        } else {
            connect(call, ecrData);
        }
    }

    private void send(PluginCall call, ECRData ecrData) {
        toast("proceeding...");
        byte[] response = aupos_bt.sendData(
                ecrData.getMsgId(),
                ecrData.getEcrNo(),
                ecrData.getEcrReceiptNo(),
                ecrData.getAmount(),
                ecrData.getField1(),
                ecrData.getField2(),
                ecrData.getField3(),
                ecrData.getField4(),
                ""); // set field5 to blank as default

        JSObject ret = getJsObject(call, response);
        // String s = String.join(" | ", "msgId: " + ecrData.getMsgId(), "ecrNo: " + ecrData.getEcrNo(), "ecrReceiptNo: " + ecrData.getEcrReceiptNo(), "amount: " + ecrData.getAmount(), "field1: " + ecrData.getField1(), "field2: " + ecrData.getField2(), "field3: " + ecrData.getField3(), "field4: " + ecrData.getField4(), "field5: " + "");
        // ret.put("data", s);
        call.resolve(ret);
    }

    private static String getMsg(String msgId) {
        String msg = "Unsupported process";
        if (msgId != null && msgId.equals("PUR")) {
            msg = "Transaction declined. Please try again with another card or payment type.";
        } else if (msgId != null && msgId.equals("REF")) {
            msg = "Refund Transaction Failed.";
        }

        return msg;
    }

    private static @NonNull JSObject getJsObject(PluginCall call, byte[] response) {
        JSObject ret = new JSObject();
        // first 5: Transaction Type
        // next 3: Response Code
        String data = new String(response);
        data = data.replaceAll("\\p{Cc}", "|");
        String[] arr = data.split("\\|", 0);
        String responseCode = "";
        if (arr.length > 2) {
            responseCode = arr[2];
        }
        String msg = "";
        String msgId = call.getString("msgId");
        switch (responseCode) {
            case "000", "001", "003", "007", "060", "061", "087", "089", "300", "400", "500", "800":
                responseCode = "200";
                if (msgId != null && msgId.equals("PUR")) {
                    msg = "Payment Successful!";
                } else if (msgId != null && msgId.equals("REC")) {
                    msg = "Reconcile Successful!";
                } else if (msgId != null && msgId.equals("REF")) {
                    msg = "Refund Card Payment Successful.";
                } else {
                    msg = "Unsupported process";
                }
                break;
            case "CAN":
                if (msgId != null && msgId.equals("PUR")) {
                    msg = "Transaction Cancelled.";
                } else if (msgId != null && msgId.equals("REF")) {
                    msg = "Refund Transaction Failed.";
                } else {
                    msg = "Unsupported process";
                }
                break;
            case "": // means timeout or no host
                responseCode = "400";
                if (arr.length > 0) {
                    if ("TIMEOUT".equals(arr[0])) {
                        msg = "The connection has timed out. Please try again in few minutes.";
                    } else if ("Host Unavailable".equals(arr[0])) {
                        msg = "Host unavailable. Please check payment terminal.";
                    } else {
                        msg = getMsg(msgId);
                    }
                } else {
                    msg = getMsg(msgId);
                }
                break;
            default:
                responseCode = "400";
                msg = getMsg(msgId);
                break;
        }
        ret.put("message", msg);
        ret.put("data", data);
        ret.put("code", responseCode);
        return ret;
    }

    @PluginMethod()
    public void send(PluginCall call) {
        ECRData ecrData = new ECRData();
    
        String msgId = call.getString("msgId");
        if (msgId == null) {
            msgId = "PUR";
        }
        ecrData.setMsgId(msgId);
        ecrData.setEcrNo(call.getString("ecrNo"));
        ecrData.setEcrReceiptNo(call.getString("ecrReceiptNo"));
        ecrData.setAmount(call.getString("amount"));

        String products = call.getString("products");
        if (products != null) {
            // process List of products
            try {
                ecrData.setField5(new Items().toList(products));
            } catch (JSONException ignored) {
            }
        }

        String interfaceType = call.getString("interfaceType");
        if (interfaceType == null) {
            interfaceType = "3"; // default to 3
        }
        ecrData.setInterfaceType(interfaceType);

        String field2 = call.getString("field2");
        if (field2 == null) {
            field2 = ""; // default to empty
        }
        ecrData.setField2(field2);

        String field3 = call.getString("field3");
        if (field3 == null) {
            field3 = ""; // default to empty
        }
        ecrData.setField3(field3);
        JSObject ret = new JSObject();
        String msg = "start; ";
        if (interfaceType.equals("1")) {
            String packageName = ecrData.getAlhamraniPackage();
            PackageManager manager = getActivity().getPackageManager();

            Intent intent = manager.getLaunchIntentForPackage(packageName);
            if (intent != null) { // if MADA app is installed
                ecrData.setInterfaceType("3");
                String data = ecrData.getJsonString();
                Log.d(TAG, data);
                intent.putExtra("Send", data);
                intent.setFlags(0);
                startActivityForResult(call, intent, "callback");
                return;
            } else {
                Context ctx = this.getContext();
                String mobileNumber = call.getString("mobileNumber");
                if (mobileNumber == null) {
                    mobileNumber = "+966508931611"; // default to test mobile number
                }
                Integer env = call.getInt("env");
                if (env == null) {
                    env = 1; // default to sandbox: 1: sandbox, 2: production
                }
                String locale = call.getString("locale");
                if (locale == null) {
                    locale = "sa"; // default to sa
                }
                // Environments environments = Environments.SANDBOX;
                // if (env == 2) {
                //    environments = Environments.PRODUCTION;
                // }
                // check if device has NFC, if none, connect to POS terminal via Bluetooth
                // mobileNumber and env will be changed based on Plugin call data later
                // String code = initializeNearPay(ctx, mobileNumber, environments, locale);
                String code = "404";
                switch (code) {
                    case "404": // no nfc installed
                        if (!AUPOS_BT.isConnected) { // check if connected
                            connectBluetooth(call, ecrData);
                            return;
                        }
                        break;
                    case "400": // nfc disabled
                        toast("please enable NFC");
                        return;
                    case "200": // nfc available and enabled
                        // prepare data
                        long longAmount = Long.parseLong(ecrData.getAmount().replace(".", "")); // [Required]
                        String transactionUuid = ecrData.getField2();  // [Required] add Transaction UUID
                        String customerReferenceNumber = ecrData.getEcrReceiptNo(); // [optional] any number you want to add as a reference
                        boolean enableReceiptUi = true; // [optional] true will enable the ui and false will disable
                        boolean enableReversal = true; // it will allow you to enable or disable the reverse button
                        long finishTimeOut = 30L; // Add the number of seconds
                        UUID transactionId = java.util.UUID.randomUUID(); // You can add your UUID here which allows you to ask about the transaction again using the same UUID
                        boolean enableUiDismiss = true ;// [optional] it will allow you to control dismissing the UI

                        final String temp = msgId;
                        switch (msgId){
                            case "PUR":
                                // proceed with payment
                                // nearPay.purchase(longAmount, customerReferenceNumber, enableReceiptUi, enableReversal, finishTimeOut,transactionId,enableUiDismiss, new PurchaseListener() {
                                //     @Override
                                //     public void onPurchaseApproved(@NonNull TransactionData transactionData) {
                                //         returnSuccess(call, ctx, transactionData, temp);
                                //     }

                                //     @Override
                                //     public void onPurchaseFailed(@NonNull PurchaseFailure purchaseFailure) {
                                //         String failedMessage = "Transaction failed";
                                //         if (purchaseFailure instanceof PurchaseFailure.GeneralFailure) {
                                //             // when there is General error .
                                //         }
                                //         else if (purchaseFailure instanceof PurchaseFailure.PurchaseDeclined) {
                                //             // when the payment declined.
                                //             failedMessage = "Transaction declined. Please try again with another card or payment type.";
                                //         }
                                //         else if (purchaseFailure instanceof PurchaseFailure.PurchaseRejected) {
                                //             // when the payment rejected.
                                //             failedMessage = "Transaction rejected. Please try again with another card or payment type.";
                                //         }
                                //         else if (purchaseFailure instanceof PurchaseFailure.AuthenticationFailed) {
                                //             // when the authentication failed .
                                //             failedMessage = "Transaction authentication failed.";
                                //         }
                                //         else if (purchaseFailure instanceof PurchaseFailure.InvalidStatus) {
                                //             // you can get the status using the following code
                                //             List<StatusCheckError> status = ((PurchaseFailure.InvalidStatus) purchaseFailure).getStatus();
                                //         }

                                //         ret.put("message", failedMessage);
                                //         call.resolve(ret);
                                //     }
                                // });
                                break;
                            case "REF":
                                // if (transactionUuid.length()>36) { // the normal value is rrn + date which is 6 characters
                                //     transactionUuid = transactionUuid.substring(0, 36);
                                // }
                                // nearPay.refund(longAmount, transactionUuid, customerReferenceNumber, enableReceiptUi, enableReversal, false, finishTimeOut, transactionId, "0000", enableUiDismiss, new RefundListener() {
                                //     @Override
                                //     public void onRefundApproved(@NonNull TransactionData transactionData) {
                                //         returnSuccess(call, ctx, transactionData, temp);
                                //     }

                                //     @Override
                                //     public void onRefundFailed(@NonNull RefundFailure refundFailure) {
                                //         String failedMessage = "Refund Transaction Failed.";
                                //         if (refundFailure instanceof RefundFailure.RefundDeclined) {
                                //             // when the refund is declined
                                //             failedMessage = "Refund Transaction Declined.";
                                //         }
                                //         else if (refundFailure instanceof RefundFailure.RefundRejected){
                                //             // when the refund is rejected
                                //             failedMessage = "Refund Transaction Rejected.";
                                //         }
                                //         else if (refundFailure instanceof RefundFailure.AuthenticationFailed){
                                //             // when the Authentication is failed
                                //             failedMessage = "Refund Transaction Authentication failed.";
                                //         }
                                //         else if (refundFailure instanceof RefundFailure.GeneralFailure){
                                //             // when there is general error .
                                //         }
                                //         else if (refundFailure instanceof RefundFailure.InvalidStatus){
                                //             // you can get the status using the following code
                                //             List<StatusCheckError> status = ((RefundFailure.InvalidStatus) refundFailure).getStatus();
                                //         }
                                //         ret.put("message", failedMessage);
                                //         call.resolve(ret);
                                //     }
                                // });
                                break;
                        }
                        return;
                }
            }

            send(call, ecrData);
        } else {
            msg = "package name not found";
            String data = ecrData.getJsonString();
            String packageName = ecrData.getAlhamraniPackage();
            // String packageName = "com.android.chrome";
            PackageManager manager = getActivity().getPackageManager();
            //  List<PackageInfo> ps = manager.getInstalledPackages(0);
            //  for (int i = 0; i < ps.size(); i++) {
            //      String a = ps.get(i).packageName;
            //      msg += a + ", ";
            //  }

            Intent intent = manager.getLaunchIntentForPackage(packageName);
            if (intent != null) {
                intent.putExtra("Send", data);
                switch (interfaceType) {
                    case "2": // via broadcast receiver: app to app
                        intent.addCategory(Intent.CATEGORY_LAUNCHER);
                        intent.setAction(Intent.ACTION_SEND);
                        intent.addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP);
                        intent.setComponent(new ComponentName(packageName, packageName + ".services.App2AppBroadcastReceiver"));
                        getActivity().sendBroadcast(intent);

                        break;
                    case "3": // launch the activity: app to app
                        intent.setFlags(0);
                        startActivityForResult(call, intent, "callback");
                        break;
                    default:
                        ret.put("message", "unknown interfaceType");
                        call.resolve(ret);
                        break;
                }
            } else {
                // msg = "package name not found";
                ret.put("message", msg);
                call.resolve(ret);
            }
        }
    }

    // private void returnSuccess(PluginCall call, Context context, @NonNull TransactionData transactionData, String process) {
    //     JSObject ret = new JSObject();
    //     List<TransactionReceipt> list = transactionData.getReceipts();
    //     if (list != null) {
    //         TransactionReceipt transactionReceipt =  list.get(0);

    //         // format the response to the pipe delimited string to not adjust parsing
    //         LabelField<String> ac = transactionReceipt.getApproval_code();
    //         String approvalCode = "";
    //         if (ac != null) {
    //             approvalCode = ac.getValue();
    //         }
    //         // need to format date as MMDD
    //         String[] arr = transactionReceipt.getStart_date().split("/");
    //         String transDate = "";
    //         if (arr.length > 1) {
    //             transDate = arr[1]+ arr[0];
    //         }
    //         // need to format amount as 000000065000
    //         String transAmount = "";
    //         String ta = transactionReceipt.getAmount_authorized().getValue();
    //         if (!ta.isEmpty()) {
    //             transAmount = ta.replace(".", "");
    //             int padLen = 12 - transAmount.length();
    //             transAmount = "0".repeat(padLen) + transAmount;
    //         }

    //         // sample: |PUR12|000|123|1234567890|000000065000|588848******4516|2112|MADA|741723|0813|232351|082323111135|5599076400000764|...
    //         String dataStr = String.join(
    //                 "|",
    //                 "",
    //                 process+"12",
    //                 "000",
    //                 call.getString("ecrNo"),
    //                 call.getString("ecrReceiptNo"),
    //                 transAmount,
    //                 transactionReceipt.getPan().replace(" ", ""),
    //                 transactionReceipt.getCard_expiration().replace("/", ""),
    //                 transactionReceipt.getCard_scheme().getName().getEnglish(),
    //                 approvalCode,
    //                 transDate,
    //                 transactionReceipt.getStart_time().replace(":", ""),
    //                 transactionReceipt.getTransaction_uuid(), // need to save the transactionUUid as rrn instead for refund: this is the Transactions External Id in the Near Pay dashboard
    //                 transactionReceipt.getTid(),
    //                 "Near Pay", // added the source of payment
    //                  transactionReceipt.getRetrieval_reference_number() // then added the main RRN
    //         );

    //         String msg = "Payment Successful!";
    //         if (!process.equals("PUR")) {
    //             msg = "Refund Card Payment Successful.";
    //         }

    //         final String m = msg;
    //         ReceiptUtilsKt.toImage(transactionReceipt, context, 384, 1, (BitmapListener) bitmap -> {
    //             if (bitmap != null) {
    //                 // transform bitmap to base64 string for printing
    //                 ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream();
    //                 bitmap.compress(Bitmap.CompressFormat.PNG, 100, byteArrayOutputStream);
    //                 byte[] byteArray = byteArrayOutputStream .toByteArray();

    //                 ret.put("receipt", Base64.getEncoder().encodeToString(byteArray));
    //             }
    //             ret.put("message", m);
    //             ret.put("data", dataStr);

    //             call.resolve(ret);
    //         });
    //     }
    // }

    @ActivityCallback
    private void callback(PluginCall call, ActivityResult result) {
        String msg = "success";
        String dataStr = "no data";
        String code = "400";
        int resultCode = result.getResultCode();
        msg =  Integer.toString(resultCode);
        Intent data = result.getData();
        if (data != null) {
            Object transactionData = Objects.requireNonNull(data.getExtras()).get("Transaction_Data");
            if (transactionData != null) {
                HashMap<String, String> hashMap = new HashMap<String, String>();
                dataStr = transactionData.toString().replace("{", "").replace("}", "");
                String[] parts = dataStr.split(", ");
                for (String part : parts) {
                    String[] pair = part.split("=");
                    if (pair.length == 2) {
                        String key = pair[0].trim();
                        String value = pair[1].trim();
                        hashMap.put(key, value);
                    }
                }

                String responseCode = hashMap.getOrDefault("response_code", "");
                String msgId = call.getString("msgId");
                switch (Objects.requireNonNull(responseCode)) {
                    case "000", "001", "003", "007", "060", "061", "087", "089", "300", "400", "500", "800":
                        code = "200";
                        if (msgId != null && msgId.equals("PUR")) {
                            msg = "Payment Successful!";
                        } else if (msgId != null && msgId.equals("REF")) {
                            msg = "Refund Card Payment Successful.";
                        } else {
                            msg = "Unsupported process";
                        }
                        break;
                    case "CAN":
                        code = "CAN";
                        if (msgId != null && msgId.equals("PUR")) {
                            msg = "Transaction Cancelled.";
                        } else if (msgId != null && msgId.equals("REF")) {
                            msg = "Refund Transaction Failed.";
                        } else {
                            msg = "Unsupported process";
                        }
                        break;
                    default:
                        msg = getMsg(msgId);
                        break;
                }
                // format the response to the pipe delimited string to not adjust parsing
                // sample: |PUR12|000|123|1234567890|000000065000|588848******4516|2112|MADA|741723|0813|232351|082323111135|5599076400000764|...
                dataStr = String.join(
                        "|",
                        "",
                        msgId+"12",
                        responseCode,
                        call.getString("ecrNo"),
                        call.getString("ecrReceiptNo"),
                        hashMap.get("transaction_amount"),
                        hashMap.get("card_number"),
                        hashMap.get("card_expiry_date"),
                        hashMap.get("card_type"),
                        hashMap.get("approval_no"),
                        hashMap.get("trans_date"),
                        hashMap.get("trans_time"),
                        hashMap.get("rrn"),
                        hashMap.get("terminal_id"),
                        "MADA" // added the source of payment
                );
            } else {
                Log.d(TAG, "transaction data is null");
                msg = "Transaction failed.";
            }
        } else {
            msg = "Transaction failed.";
        }

        JSObject ret = new JSObject();
        ret.put("code", code);
        ret.put("data", dataStr);
        ret.put("message", msg);
        call.resolve(ret);
    }

    private Bitmap scaleBitmap(Bitmap bm, float scaleFactor) {
        int width = bm.getWidth();
        int height = bm.getHeight();
        Matrix matrix = new Matrix();
        matrix.postScale(scaleFactor, scaleFactor);
        return Bitmap.createBitmap(bm, 0, 0, width, height, matrix, true);
    }

    private void toastPrinterDisconnected() {
        toast("printer disconnected");
        mPrinter.clearCommandBuffer();
        try {
            mPrinter.disconnect();
        } catch (Exception ex) {
            // Do nothing
        }
        mPrinter = null;
    }

    @PluginMethod()
    public void print(PluginCall call) {
        JSObject ret = new JSObject();
        String msg = "Failed to print receipt. Please try again.";
        String code = "400";

        String receipt = call.getString("receipt");
        if (receipt == null) {
            receipt = "";
        }

        String openDrawer = call.getString("openDrawer");
        if (openDrawer == null) {
            openDrawer = "false";
        }

        ECRData ecrData = new ECRData();
        String packageName = ecrData.getAlhamraniPackage();
        PackageManager manager = getActivity().getPackageManager();

        // check whether MADA app is installed
        Intent temp = manager.getLaunchIntentForPackage(packageName);
        // if not installed in POS and has no built in printer
        if (openDrawer.equals("true") && temp == null ) {
            if (!builtInPrinterConnected) {
                // connect to bluetooth first and open cash drawer
                if (mPrinter == null) {
                    connectBluetoothPrinter();
                } else {
                    // check if still connected
                    if (mPrinter.getStatus().getConnection() == com.epson.epos2.printer.Printer.SWITCH_OFF) {
                        toastPrinterDisconnected();
                        ret.put("code", code);
                        call.resolve(ret);
                        return;
                    }
                    openDrawer();
                }
            } else {
                CashBox cashbox = mOmniDriver.getCashBox(new Bundle());
                cashbox.openBox();
            }
            code = "200";
            ret.put("code", code);
            call.resolve(ret);
            return; // do not proceed on printing
        }

        byte[] image = Base64.getDecoder().decode(receipt);

        Bitmap rcpt = BitmapFactory.decodeByteArray(image, 0, image.length);
        if (rcpt == null) {
            toast("receipt is null");
        } else {
            ByteArrayOutputStream bsRcpt = new ByteArrayOutputStream();
            // if built in printer, enlarge since it is using 75mm paper
            // and MADA App is just using 55mm paper
            if (builtInPrinterConnected) {
                rcpt = scaleBitmap(rcpt, 1.5f);
            }
            rcpt.compress(Bitmap.CompressFormat.PNG, 100, bsRcpt);
            image = bsRcpt.toByteArray();
        }

        try {
            // check first if integrated printer is present
            boolean success = true;
            if (builtInPrinterConnected) {
                try {
                    Printer printer = mOmniDriver.getPrinter(new Bundle());
                    printer.openDevice(0);
                    int status = printer.getStatus();
                    if (status == 0) {
                        printer.addImage(image, Align.CENTER, 0);
                        printer.feedLine(3);
                        printer.cutPaper();
                        printer.startPrint((new OnPrintListener() {
                            public void onSuccess() {
                                toast("print success");
                            }
                            public void onFail(int error) {
                                toast("print failed");
                            }
                        }));
                    }
                    printer.closeDevice();
                } catch (OmniDriverException e) {
                    toast("Failed to print. Please check cable or power, then try again. [2]");
                    success = false;
                }
            } else {
                // check for MADA App first
                if (temp != null) {
                    final Intent intent = new Intent();
                    intent.setAction(ecrData.getPackageName());
                    intent.putExtra("RcptImg", image);
                    intent.addFlags(Intent.FLAG_INCLUDE_STOPPED_PACKAGES);
                    intent.setComponent(new ComponentName(packageName, packageName +".services.App2AppBroadcastReceiver"));
                    getActivity().sendBroadcast(intent);
                } else {
                    // for epson printer
                    // connect to bluetooth and print
                    if (mPrinter == null) {
                        connectBluetoothPrinter();
                        return;
                    } else {
                        // check if still connected
                        if (mPrinter.getStatus().getConnection() == com.epson.epos2.printer.Printer.SWITCH_OFF) {
                            toastPrinterDisconnected();
                            success = false;
                        } else {
                            print(rcpt);
                        }
                    }
                }
            }

            if (success) {
                code = "200";
                msg = "success";
            }
        } catch (Exception e) {
            toast("Failed to print. Please check cable or power, then try again [3]");
            Log.e("Error ECR", "Error sending txn data");
        }

        ret.put("code", code);
        ret.put("message", msg);
        call.resolve(ret);
    }

    private void openDrawer() {
        try {
            mPrinter.addPulse(com.epson.epos2.printer.Printer.PARAM_DEFAULT,
                    com.epson.epos2.printer.Printer.PARAM_DEFAULT);
            mPrinter.sendData(com.epson.epos2.printer.Printer.PARAM_DEFAULT);
            mPrinter.clearCommandBuffer();
        } catch (Exception e) {
            toast("Failed to open cash box. Please check cable or power, then try again.");
            mPrinter.clearCommandBuffer();
            try {
                mPrinter.disconnect();
            }
            catch (Exception ex) {
                // Do nothing
            }
            mPrinter = null;
        }
    }

    private void print(Bitmap rcpt) {
        try {
            assert rcpt != null;
            rcpt = scaleBitmap(rcpt, 1.5f); // scale down first
            mPrinter.addImage(rcpt, 0, 0,
                    rcpt.getWidth(),
                    rcpt.getHeight(),
                    com.epson.epos2.printer.Printer.COLOR_1,
                    com.epson.epos2.printer.Printer.MODE_MONO,
                    com.epson.epos2.printer.Printer.HALFTONE_DITHER,
                    com.epson.epos2.printer.Printer.PARAM_DEFAULT,
                    com.epson.epos2.printer.Printer.COMPRESS_AUTO);

            mPrinter.addFeedLine(3);
            mPrinter.addCut(com.epson.epos2.printer.Printer.CUT_FEED);
            mPrinter.sendData(com.epson.epos2.printer.Printer.PARAM_DEFAULT);
            mPrinter.clearCommandBuffer();
        } catch (Exception e) {
            toast("Failed to print. Please check cable or power, then try again. [1]");
            mPrinter.clearCommandBuffer();
            try {
                mPrinter.disconnect();
            }
            catch (Exception ex) {
                // Do nothing
            }
            mPrinter = null;
        }
    }

    @PluginMethod()
    // public void logoutNearPay(PluginCall call) {
    //     if (nearPay != null) {
    //         nearPay.logout(new LogoutListener() {
    //             @Override
    //             public void onLogoutCompleted() {
    //             }

    //             @Override
    //             public void onLogoutFailed(@NonNull LogoutFailure logoutFailure) {
    //                 if (logoutFailure instanceof LogoutFailure.AlreadyLoggedOut) {
    //                     // when the user is already logged out
    //                 }
    //                 else  if (logoutFailure instanceof LogoutFailure.GeneralFailure) {
    //                     // when the error is general error
    //                 }
    //             }
    //         });
    //     }

    //     JSObject ret = new JSObject();
    //     ret.put("code", "200");
    //     call.resolve(ret);
    // }
    private void toast(String s) {
        Toast.makeText(getActivity(), s, Toast.LENGTH_SHORT).show();
    }

    @Override
    public void onDisconnect() {
        toast("disconnected. please check payment terminal connection");
    }

    @Override
    public void onConnected(String s) {
        toast("successfully connected to " + s);
    }

    @Override
    public void onConnecting() {
        // toast("please wait...");
    }

    @Override
    public void onFailedConnection() {
        toast("connection failed");
    }
}