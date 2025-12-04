package com.alhamrani.au_kiosk;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.List;

public class Items {
    // properties
    private String barcode;
    private String category;
    private String description;
    private String image_url;
    private String name;
    private String price;
    private String item_id;
    private String quantity;
    private String unit;
    private String sale;
    private String user_id;

    // accessors
    // barcode
    public void setBarcode(String value) {
        this.barcode = value;
    }

    public String getBarcode() {
        return this.barcode;
    }

    // category
    public void setCategory(String value) {
        this.category = value;
    }

    public String getCategory() {
        return this.category;
    }

    // description
    public void setDescription(String value) {
        this.description = value;
    }

    public String getDescription() {
        return this.description;
    }

    // image_url
    public void setImageUrl(String value) {
        this.image_url = value;
    }

    public String getImageUrl() {
        return this.image_url;
    }

    // name
    public void setName(String value) {
        this.name = value;
    }

    public String getName() {
        return this.name;
    }

    // price
    public void setPrice(String value) {
        this.price = value;
    }

    public String getPrice() {
        return this.price;
    }

    // item_id
    public void setItemId(String value) {
        this.item_id = value;
    }

    public String getItemId() {
        return this.item_id;
    }

    // quantity
    public void setQuantity(String value) {
        this.quantity = value;
    }

    public String getQuantity() {
        return this.quantity;
    }

    // unit
    public void setUnit(String value) {
        this.unit = value;
    }

    public String getUnit() {
        return this.unit;
    }

    // sale
    public void setSale(String value) {
        this.sale = value;
    }

    public String getSale() {
        return this.sale;
    }

    // user_id
    public void setUserId(String value) {
        this.user_id = value;
    }

    public String getUserId() {
        return this.user_id;
    }

    // methods
    public List<Items> toList(String value) throws JSONException {
        JSONArray arr = new JSONArray(value);
        List<Items> products = new ArrayList<>();
        for (int i = 0; i < arr.length(); i++) {
            JSONObject obj = arr.getJSONObject(i);
            Items item = new Items();

            item.setBarcode(obj.getString("barcode"));
            item.setCategory(obj.getString("category"));
            item.setDescription(obj.getString("description"));
            item.setImageUrl(obj.getString("imageUrl"));
            item.setName(obj.getString("name"));
            item.setPrice(obj.getString("price"));
            item.setItemId(obj.getString("itemId"));
            item.setQuantity(obj.getString("quantity"));
            item.setUnit(obj.getString("unit"));
            item.setSale(obj.getString("sale"));
            item.setUserId(obj.getString("userId"));

            products.add(item);
        }

        return products;
    }
}
