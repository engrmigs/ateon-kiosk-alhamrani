package com.alhamrani.au_kiosk;

import android.os.Bundle;

import com.getcapacitor.BridgeActivity;

import android.app.Activity;
import android.app.ActivityOptions;
import android.content.Context;
import android.content.Intent;
import android.hardware.display.DisplayManager;
import android.util.Log;
import android.view.Display;
import android.content.IntentFilter;


public class MainActivity extends BridgeActivity {
    // static final String packageName = "com.vanstone.alhamraniapp";
    // MyBroadcastReceiver MyReceiver = new MyBroadcastReceiver();

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        // IntentFilter intentFilter;
        // intentFilter = new IntentFilter(packageName);
        // if (intentFilter != null) {
        //     registerReceiver(MyReceiver, intentFilter);
        // }

        registerPlugin(ECRDataPlugin.class);
//         registerPlugin(CustomerScreenPlugin.class);
         registerPlugin(AppDataPlugin.class);
        super.onCreate(savedInstanceState);
        display();

    }
    public void display() {
        Display[] displays = ((DisplayManager) getSystemService(Context.DISPLAY_SERVICE)).getDisplays();

        ActivityOptions options = ActivityOptions.makeBasic();
        if (displays.length >= 2) {
            Log.d("displayid", "val "+ displays[1].getDisplayId());
            options.setLaunchDisplayId(displays[1].getDisplayId());
            Intent intent = new Intent(this, SecondActivity.class);
            intent.addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP);
            intent.putExtra("CUSTOMER SCREEN", "screen");
            startActivity(intent, options.toBundle());
        }
    }

    // @Override
    // public void onDestroy() {
    //     super.onDestroy();
    //     if (MyReceiver != null)
    //         unregisterReceiver(MyReceiver);
    // }
}
