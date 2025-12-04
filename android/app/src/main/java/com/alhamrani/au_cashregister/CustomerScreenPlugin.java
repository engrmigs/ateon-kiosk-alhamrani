package com.alhamrani.au_kiosk;


import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;

import androidx.activity.result.ActivityResult;

@CapacitorPlugin(name = "CustomerScreen")
public class CustomerScreenPlugin extends Plugin {

    @PluginMethod()
    public void getDisplay(PluginCall call) {
        JSObject ret = new JSObject();
        ret.put("value", true);
        call.resolve(ret);
    }


    @ActivityCallback
    private void callback(PluginCall call, ActivityResult result) {
        if (call == null) {
            return;
        }

    }
}