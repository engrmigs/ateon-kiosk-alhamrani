package com.alhamrani.au_kiosk;


import android.content.Intent;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "AppData")
public class AppDataPlugin extends Plugin {

    @PluginMethod()
    public void setLang(PluginCall call) {
        JSObject ret = new JSObject();
        ret.put("value", true);
        call.resolve(ret);


        Intent intent = new Intent(getActivity().getApplicationContext(), SecondActivity.class);
        startActivityForResult(call, intent, 1);

//        SecondActivity.sa.finish();
//        Intent intent = new Intent(getActivity(), SecondActivity.class);
//        intent.putExtra("lang", true);
//        getActivity().startActivity(intent);

    }

    @PluginMethod()
    public void sendData(PluginCall call) {
        if (SecondActivity.sa != null) {
            String data = call.getString("key_name", "default_value");
            Intent intent = new Intent(SecondActivity.sa, SecondActivity.class);
            intent.putExtra("key_name", data);
            intent.addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP);
            SecondActivity.sa.startActivity(intent);
            JSObject result = new JSObject();
            result.put("status", "success");
            call.resolve(result);
        } else {
            JSObject result = new JSObject();
            result.put("status", "error");
            result.put("message", "SecondActivity is not initialized.");
            call.reject(result.getString("message"));
        }
    }
}
