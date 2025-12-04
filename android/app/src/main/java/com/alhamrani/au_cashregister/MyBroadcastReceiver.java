package com.alhamrani.au_kiosk;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

public class MyBroadcastReceiver extends BroadcastReceiver {

    @Override
    public void onReceive(Context context, Intent intent) {
            // on receive, send to broadcast receiver of capacitor also to handle the data
            // to prompt success or not
//        Bundle extras = intent.getExtras();
//        if (extras != null && extras.get("Transaction_Data") != null) {
//            Intent intent2open = new Intent(context, DisplayResponse.class);
//            //Call the class here that contains the display receipt or handles the cancel response
//            intent2open.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
//            intent2open.addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP);
//            intent2open.putExtra("Transaction_Data", extras.get("Transaction_Data").toString());
//            context.startActivity(intent2open);
//        }
        throw new RuntimeException("not yet implemented");
    }
}