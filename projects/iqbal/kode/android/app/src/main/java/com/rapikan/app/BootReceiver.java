package com.rapikan.app;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;

import org.json.JSONArray;
import org.json.JSONObject;

public class BootReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        if (intent == null || !Intent.ACTION_BOOT_COMPLETED.equals(intent.getAction())) return;
        SharedPreferences prefs = context.getSharedPreferences("rapikan_alarms", Context.MODE_PRIVATE);
        String json = prefs.getString("alarms", "[]");
        long now = System.currentTimeMillis();
        try {
            JSONArray arr = new JSONArray(json);
            for (int i = 0; i < arr.length(); i++) {
                JSONObject o = arr.getJSONObject(i);
                String id = o.optString("id", "");
                if (id.trim().isEmpty()) continue;
                String title = o.optString("title", "RapiKan");
                long triggerAt = o.optLong("triggerAt", 0);
                if (triggerAt <= now) continue;
                int notifId = o.optInt("notifId", id.hashCode());
                String folder = o.optString("folder", "");
                String note = o.optString("note", "");
                String timeText = o.optString("timeText", "");
                AlarmScheduler.schedule(context, id, title, triggerAt, notifId, folder, note, timeText);
            }
        } catch (Exception e) {
            // ignore invalid data
        }
    }
}