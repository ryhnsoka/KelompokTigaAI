package com.rapikan.app;

import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.webkit.JavascriptInterface;

import org.json.JSONArray;
import org.json.JSONObject;

public class RapiKanBridge {
    private final Context context;

    public RapiKanBridge(Context context) {
        this.context = context;
    }

    @JavascriptInterface
    public void scheduleReminder(String id, String title, long triggerAtMillis, String folder, String note, String timeText) {
        if (id == null || id.trim().isEmpty()) return;
        if (title == null || title.trim().isEmpty()) title = "RapiKan";
        if (triggerAtMillis <= System.currentTimeMillis()) return;
        int notifId = getOrCreateNotifId(id);
        AlarmScheduler.schedule(context, id, title, triggerAtMillis, notifId, folder, note, timeText);
        persist(id, title, triggerAtMillis, notifId, folder, note, timeText, true);
    }

    @JavascriptInterface
    public void cancelReminder(String id) {
        if (id == null || id.trim().isEmpty()) return;
        AlarmScheduler.cancel(context, id);
        persist(id, null, 0, 0, null, null, null, false);
    }

    @JavascriptInterface
    public void syncReminders(String json) {
        if (json == null) return;
        try {
            JSONArray arr = new JSONArray(json);
            SharedPreferences prefs = context.getSharedPreferences("rapikan_alarms", Context.MODE_PRIVATE);
            String old = prefs.getString("alarms", "[]");
            try {
                JSONArray oldArr = new JSONArray(old);
                for (int i = 0; i < oldArr.length(); i++) {
                    JSONObject o = oldArr.optJSONObject(i);
                    if (o != null) {
                        String id = o.optString("id", "");
                        if (!id.trim().isEmpty()) AlarmScheduler.cancel(context, id);
                    }
                }
            } catch (Exception e) {}

            SharedPreferences.Editor ed = prefs.edit();
            JSONArray store = new JSONArray();
            for (int i = 0; i < arr.length(); i++) {
                JSONObject o = arr.optJSONObject(i);
                if (o == null) continue;
                String id = o.optString("id", "");
                if (id.trim().isEmpty()) continue;
                String title = o.optString("title", "RapiKan");
                if (title.trim().isEmpty()) title = "RapiKan";
                long triggerAt = o.optLong("triggerAt", 0);
                if (triggerAt <= System.currentTimeMillis()) continue;
                String folder = o.optString("folder", "");
                String note = o.optString("note", "");
                String timeText = o.optString("timeText", "");
                int notifId = getOrCreateNotifId(id);
                AlarmScheduler.schedule(context, id, title, triggerAt, notifId, folder, note, timeText);
                JSONObject s = new JSONObject();
                s.put("id", id);
                s.put("title", title);
                s.put("triggerAt", triggerAt);
                s.put("notifId", notifId);
                s.put("folder", folder);
                s.put("note", note);
                s.put("timeText", timeText);
                store.put(s);
            }
            ed.putString("alarms", store.toString());
            ed.apply();
        } catch (Exception e) {
            // ignore invalid payload
        }
    }

    @JavascriptInterface
    public void requestNotificationPermission() {
        if (context instanceof MainActivity) {
            ((MainActivity) context).requestNotificationPermissionFromJs();
        }
    }

    @JavascriptInterface
    public void pickProfilePhoto() {
        if (context instanceof MainActivity) {
            final MainActivity act = (MainActivity) context;
            act.runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    act.pickProfilePhotoFromJs();
                }
            });
        }
    }

    @JavascriptInterface
    public void saveFile(final String fileName, final String mimeType, final String content) {
        if (context instanceof MainActivity) {
            final MainActivity act = (MainActivity) context;
            act.runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    act.saveFileFromJs(fileName, mimeType, content);
                }
            });
        }
    }

    @JavascriptInterface
    public void pickRestoreFile() {
        if (context instanceof MainActivity) {
            final MainActivity act = (MainActivity) context;
            act.runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    act.pickRestoreFileFromJs();
                }
            });
        }
    }

    @JavascriptInterface
    public boolean isNotificationPermissionGranted() {
        if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.TIRAMISU) {
            return context.checkSelfPermission(android.Manifest.permission.POST_NOTIFICATIONS) == android.content.pm.PackageManager.PERMISSION_GRANTED;
        }
        return true;
    }

    @JavascriptInterface
    public void openNotificationSettings() {
        Intent intent = new Intent(android.provider.Settings.ACTION_APP_NOTIFICATION_SETTINGS);
        intent.putExtra(android.provider.Settings.EXTRA_APP_PACKAGE, context.getPackageName());
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        context.startActivity(intent);
    }

    private int getOrCreateNotifId(String id) {
        SharedPreferences prefs = context.getSharedPreferences("rapikan_alarms", Context.MODE_PRIVATE);
        String json = prefs.getString("alarms", "[]");
        try {
            JSONArray arr = new JSONArray(json);
            for (int i = 0; i < arr.length(); i++) {
                JSONObject o = arr.optJSONObject(i);
                if (o != null && id.equals(o.optString("id", ""))) {
                    int nid = o.optInt("notifId", 0);
                    if (nid != 0) return nid;
                }
            }
        } catch (Exception e) {}
        int counter = prefs.getInt("notif_counter", 1000);
        counter++;
        prefs.edit().putInt("notif_counter", counter).apply();
        return counter;
    }

    private void persist(String id, String title, long triggerAt, int notifId, String folder, String note, String timeText, boolean add) {
        SharedPreferences prefs = context.getSharedPreferences("rapikan_alarms", Context.MODE_PRIVATE);
        String json = prefs.getString("alarms", "[]");
        JSONArray arr;
        try { arr = new JSONArray(json); } catch (Exception e) { arr = new JSONArray(); }
        JSONArray newArr = new JSONArray();
        for (int i = 0; i < arr.length(); i++) {
            try {
                JSONObject o = arr.getJSONObject(i);
                if (!id.equals(o.optString("id", ""))) {
                    newArr.put(o);
                }
            } catch (Exception e) {}
        }
        if (add) {
            try {
                JSONObject o = new JSONObject();
                o.put("id", id);
                o.put("title", title);
                o.put("triggerAt", triggerAt);
                o.put("notifId", notifId);
                o.put("folder", folder != null ? folder : "");
                o.put("note", note != null ? note : "");
                o.put("timeText", timeText != null ? timeText : "");
                newArr.put(o);
            } catch (Exception e) {}
        }
        prefs.edit().putString("alarms", newArr.toString()).apply();
    }
}