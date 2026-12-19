package com.rapikan.app;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.util.Log;

public class AlarmScheduler {
    public static void schedule(Context context, String id, String title, long triggerAtMillis, int notifId,
                               String folder, String note, String timeText) {
        if (id == null || id.trim().isEmpty()) return;
        if (triggerAtMillis <= System.currentTimeMillis()) return;
        AlarmManager am = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;
        Intent intent = new Intent(context, AlarmReceiver.class);
        intent.setData(Uri.parse("rapikan://reminder/" + id));
        intent.putExtra("id", id);
        intent.putExtra("title", title != null ? title : "RapiKan");
        intent.putExtra("notifId", notifId);
        intent.putExtra("folder", folder != null ? folder : "");
        intent.putExtra("note", note != null ? note : "");
        intent.putExtra("timeText", timeText != null ? timeText : "");
        int flags = PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE;
        PendingIntent pi = PendingIntent.getBroadcast(context, 0, intent, flags);
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, triggerAtMillis, pi);
            } else {
                am.set(AlarmManager.RTC_WAKEUP, triggerAtMillis, pi);
            }
            Log.d("RapiKanAlarm", "schedule id=" + id + " triggerAt=" + triggerAtMillis);
        } catch (Exception e) {
            am.set(AlarmManager.RTC_WAKEUP, triggerAtMillis, pi);
        }
    }

    public static void cancel(Context context, String id) {
        if (id == null || id.trim().isEmpty()) return;
        AlarmManager am = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;
        Intent intent = new Intent(context, AlarmReceiver.class);
        intent.setData(Uri.parse("rapikan://reminder/" + id));
        int flags = PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE;
        PendingIntent pi = PendingIntent.getBroadcast(context, 0, intent, flags);
        am.cancel(pi);
        pi.cancel();
        Log.d("RapiKanAlarm", "cancel id=" + id);
    }
}