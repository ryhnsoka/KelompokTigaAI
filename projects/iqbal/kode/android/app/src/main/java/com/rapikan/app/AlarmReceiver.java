package com.rapikan.app;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Build;

import androidx.core.app.NotificationCompat;

public class AlarmReceiver extends BroadcastReceiver {
    public static final String CHANNEL_ID = "rapikan_reminders";

    @Override
    public void onReceive(Context context, Intent intent) {
        if (intent == null) return;
        String id = intent.getStringExtra("id");
        String title = intent.getStringExtra("title");
        int notifId = intent.getIntExtra("notifId", 0);
        String folder = intent.getStringExtra("folder");
        String note = intent.getStringExtra("note");
        String timeText = intent.getStringExtra("timeText");
        if (id == null || id.trim().isEmpty()) return;
        if (title == null || title.trim().isEmpty()) title = "RapiKan";
        if (notifId == 0) notifId = id.hashCode();
        if (folder == null) folder = "";
        if (note == null) note = "";
        if (timeText == null) timeText = "";

        NotificationManager nm = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            if (nm.getNotificationChannel(CHANNEL_ID) == null) {
                NotificationChannel channel = new NotificationChannel(CHANNEL_ID, "Pengingat RapiKan", NotificationManager.IMPORTANCE_HIGH);
                channel.setDescription("Pengingat kegiatan RapiKan");
                nm.createNotificationChannel(channel);
            }
        }

        String content = formatNotificationContent(folder, title, timeText);

        NotificationCompat.Builder builder = new NotificationCompat.Builder(context, CHANNEL_ID)
                .setSmallIcon(R.drawable.ic_notification)
                .setContentTitle("Pengingat RapiKan")
                .setContentText(content)
                .setPriority(NotificationCompat.PRIORITY_HIGH)
                .setAutoCancel(true);

        if (!note.trim().isEmpty()) {
            builder.setStyle(new NotificationCompat.BigTextStyle().bigText(note));
        }

        Intent openIntent = new Intent(context, MainActivity.class);
        openIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent contentIntent = PendingIntent.getActivity(context, notifId, openIntent, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        builder.setContentIntent(contentIntent);

        try {
            nm.notify(notifId, builder.build());
        } catch (Exception e) {
            // ignore
        }
    }

    static String formatNotificationContent(String folder, String title, String timeText) {
        String f = folder != null ? folder.toLowerCase() : "";
        String t = (title != null && !title.trim().isEmpty()) ? title.trim() : "RapiKan";
        String tm = timeText != null ? timeText.trim() : "";

        if (f.contains("pinjaman")) {
            return "Pengingat pengembalian: " + t + " sudah mendekati jatuh tempo.";
        }
        if (f.contains("tagihan") || f.contains("langganan") || f.contains("cicilan")) {
            return "Jangan lupa, " + t + " perlu segera dibayar.";
        }
        if (f.contains("dokumen")) {
            return "Dokumen " + t + " akan segera kedaluwarsa.";
        }
        if (f.contains("servis") || f.contains("perawatan")) {
            return "Sudah waktunya memperhatikan " + t + ".";
        }
        if (!tm.isEmpty()) {
            return "Saatnya bersiap! Ada kegiatan " + t + " pukul " + tm + ".";
        }
        return "Saatnya bersiap! Ada kegiatan " + t + ".";
    }
}