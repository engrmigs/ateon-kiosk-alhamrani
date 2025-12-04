package com.alhamrani.au_kiosk;

import com.google.gson.Gson;

import java.util.List;

public class ECRData {
    // properties
    private String msg_id;
    private String ecr_no;
    private String ecr_receipt_no;
    private String amount;
    private String packagename;
    private String broadcastRecieverpackage;
    private String field1;
    private String field2;
    private String field3;
    private String field4;
    private List<Items> field5;
    private String interface_type;

    // constructor
    public ECRData() {
        // void set defaults
        this.packagename = getPackageName();
        this.broadcastRecieverpackage = getPackageName()+".MyBroadcastReceiver";
        this.field1 = "";
        this.field2 = "";
        this.field3 = "";
        this.field4 = "";
    }

    // accessors
    // msg_id
    public void setMsgId(String value) {
        this.msg_id = value;
    }

    public String getMsgId() {
        return this.msg_id;
    }

    // ecr_no
    public void setEcrNo(String value) {
        this.ecr_no = value;
    }

    public String getEcrNo() {
        return this.ecr_no;
    }
    
    // ecr_receipt_no
    public void setEcrReceiptNo(String value) {
        this.ecr_receipt_no = value;
    }

    public String getEcrReceiptNo() {
        return this.ecr_receipt_no;
    }
    
    // amount
    public void setAmount(String value) {
        this.amount = value;
    }

    public String getAmount() {
        return this.amount;
    }
    
    // packagename
    public void setPackagename(String value) {
        this.packagename = value;
    }

    public String getPackagename() {
        return this.packagename;
    }
    
    // broadcastRecieverpackage
    public void setBroadcastRecieverpackage(String value) {
        this.broadcastRecieverpackage = value;
    }

    public String getBroadcastRecieverpackage() {
        return this.broadcastRecieverpackage;
    }
    
    // field1
    public void setField1(String value) {
        this.field1 = value;
    }

    public String getField1() {
        return this.field1;
    }
    
    // field2
    public void setField2(String value) {
        this.field2 = value;
    }

    public String getField2() {
        return this.field2;
    }
    
    // field3
    public void setField3(String value) {
        this.field3 = value;
    }

    public String getField3() {
        return this.field3;
    }
    
    // field4
    public void setField4(String value) {
        this.field4 = value;
    }

    public String getField4() {
        return this.field4;
    }
    
    // field5
    public void setField5(List<Items> value) {
        this.field5 = value;
    }

    public List<Items> getField5() {
        return this.field5;
    }
    
    // interface_type
    public void setInterfaceType(String value) {
        this.interface_type = value;
    }

    public String getInterfaceType() {
        return this.interface_type;
    }

    // methods
    public String getPackageName() {
        return "com.alhamrani.au_kiosk";
    }

    public String getAlhamraniPackage() {
        return "com.vanstone.alhamraniapp";
    }

    public String getJsonString() {
        Gson gson = new Gson();
        return gson.toJson(this);
    }
}
