package com.alhamrani.au_kiosk;
import android.app.Activity;
import android.content.Intent;
import android.os.Bundle;
import android.util.Log;

import com.getcapacitor.Bridge;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.JSObject;

public class SecondActivity extends BridgeActivity {
    public static Activity sa;
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(CustomerScreenPlugin.class);
        super.onCreate(savedInstanceState);
        sa=this;
    }
    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        String receivedData = intent.getStringExtra("key_name");
        if (receivedData != null) {
//            Log.d("SecondActivity", "Received data: " + receivedData);
            Bridge bridge = this.getBridge();
            if (bridge != null) {
                JSObject data = new JSObject();
                data.put("receivedData", receivedData);
                bridge.triggerJSEvent("onDataReceived", "window", data.toString());
            }
        }
    }
}
