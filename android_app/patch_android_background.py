#!/usr/bin/env python3
"""
Patches the generated Capacitor Android project with:
1. AudioKeepAliveService (real Android Foreground Service with FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK,
   PARTIAL_WAKE_LOCK, and WifiLock so Android NEVER kills audio when screen turns off or during long streams).
2. MainActivity.java JavascriptInterface (`window.LaujuNative.setPlaying(boolean)`) + onPause/onStop WebView keep-alive.
3. AndroidManifest.xml permissions & service registration.
"""
import glob
import os
import re

MANIFEST = "android/app/src/main/AndroidManifest.xml"

SERVICE_JAVA = '''package {pkg};

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.net.wifi.WifiManager;
import android.os.Build;
import android.os.IBinder;
import android.os.PowerManager;

public class AudioKeepAliveService extends Service {{
    private static final String CHANNEL_ID = "lauju_audio_playback";
    private static final int NOTIF_ID = 1909;
    private PowerManager.WakeLock wakeLock;
    private WifiManager.WifiLock wifiLock;

    @Override
    public void onCreate() {{
        super.onCreate();
        createChannel();
        try {{
            PowerManager pm = (PowerManager) getSystemService(Context.POWER_SERVICE);
            if (pm != null) {{
                wakeLock = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "LaujuHoerspiele::AudioWakeLock");
                wakeLock.setReferenceCounted(false);
                wakeLock.acquire(4 * 60 * 60 * 1000L);
            }}
        }} catch (Exception ignored) {{}}
        try {{
            WifiManager wm = (WifiManager) getApplicationContext().getSystemService(Context.WIFI_SERVICE);
            if (wm != null) {{
                int mode = Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q
                        ? WifiManager.WIFI_MODE_FULL_LOW_LATENCY
                        : WifiManager.WIFI_MODE_FULL_HIGH_PERF;
                wifiLock = wm.createWifiLock(mode, "LaujuHoerspiele::AudioWifiLock");
                wifiLock.setReferenceCounted(false);
                wifiLock.acquire();
            }}
        }} catch (Exception ignored) {{}}
    }}

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {{
        String title = intent != null ? intent.getStringExtra("title") : null;
        if (title == null || title.isEmpty()) {{
            title = "Lauju Hörspiele – Wiedergabe läuft";
        }}
        Intent launchIntent = new Intent(this, MainActivity.class);
        launchIntent.setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        int piFlags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {{
            piFlags |= PendingIntent.FLAG_IMMUTABLE;
        }}
        PendingIntent pi = PendingIntent.getActivity(this, 0, launchIntent, piFlags);

        Notification.Builder nb = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                ? new Notification.Builder(this, CHANNEL_ID)
                : new Notification.Builder(this);
        Notification notif = nb
                .setContentTitle("Lauju Hörspiele")
                .setContentText(title)
                .setSmallIcon(android.R.drawable.ic_media_play)
                .setOngoing(true)
                .setContentIntent(pi)
                .build();

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {{
            startForeground(NOTIF_ID, notif, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);
        }} else {{
            startForeground(NOTIF_ID, notif);
        }}
        return START_STICKY;
    }}

    private void createChannel() {{
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {{
            NotificationChannel ch = new NotificationChannel(
                    CHANNEL_ID,
                    "Hörspiel-Wiedergabe",
                    NotificationManager.IMPORTANCE_LOW
            );
            ch.setDescription("Hält die Hörspiel-Wiedergabe stabil im Hintergrund aktiv");
            ch.setSound(null, null);
            NotificationManager nm = getSystemService(NotificationManager.class);
            if (nm != null) nm.createNotificationChannel(ch);
        }}
    }}

    @Override
    public void onDestroy() {{
        try {{ if (wakeLock != null && wakeLock.isHeld()) wakeLock.release(); }} catch (Exception ignored) {{}}
        try {{ if (wifiLock != null && wifiLock.isHeld()) wifiLock.release(); }} catch (Exception ignored) {{}}
        stopForeground(true);
        super.onDestroy();
    }}

    @Override
    public IBinder onBind(Intent intent) {{
        return null;
    }}
}}
'''

MAIN_ACTIVITY_JAVA = '''package {pkg};

import android.content.Intent;
import android.os.Build;
import android.os.Bundle;
import android.webkit.JavascriptInterface;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {{
    private volatile boolean isAudioPlaying = false;

    public class LaujuNativeBridge {{
        @JavascriptInterface
        public void setPlaying(boolean playing, String title) {{
            isAudioPlaying = playing;
            runOnUiThread(() -> {{
                try {{
                    Intent svc = new Intent(MainActivity.this, AudioKeepAliveService.class);
                    if (playing) {{
                        svc.putExtra("title", title != null ? title : "Wiedergabe aktiv");
                        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {{
                            startForegroundService(svc);
                        }} else {{
                            startService(svc);
                        }}
                    }} else {{
                        stopService(svc);
                    }}
                }} catch (Exception ignored) {{}}
            }});
        }}
    }}

    @Override
    public void onCreate(Bundle savedInstanceState) {{
        super.onCreate(savedInstanceState);
        try {{
            if (this.bridge != null && this.bridge.getWebView() != null) {{
                this.bridge.getWebView().addJavascriptInterface(new LaujuNativeBridge(), "LaujuNative");
            }}
        }} catch (Exception ignored) {{}}
    }}

    @Override
    public void onPause() {{
        super.onPause();
        if (this.bridge != null && this.bridge.getWebView() != null) {{
            this.bridge.getWebView().onResume();
            this.bridge.getWebView().resumeTimers();
        }}
    }}

    @Override
    public void onStop() {{
        super.onStop();
        if (isAudioPlaying && this.bridge != null && this.bridge.getWebView() != null) {{
            this.bridge.getWebView().onResume();
            this.bridge.getWebView().resumeTimers();
        }}
    }}

    @Override
    public void onDestroy() {{
        try {{ stopService(new Intent(this, AudioKeepAliveService.class)); }} catch (Exception ignored) {{}}
        super.onDestroy();
    }}
}}
'''


def main():
    # 1. Patch AndroidManifest.xml
    s = open(MANIFEST, "r", encoding="utf-8").read()
    s = s.replace('android:allowBackup="true"', 'android:allowBackup="false"')
    perms = [
        '    <uses-permission android:name="android.permission.WAKE_LOCK" />',
        '    <uses-permission android:name="android.permission.FOREGROUND_SERVICE" />',
        '    <uses-permission android:name="android.permission.FOREGROUND_SERVICE_MEDIA_PLAYBACK" />',
        '    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />',
        '    <uses-permission android:name="android.permission.ACCESS_WIFI_STATE" />',
    ]
    missing_perms = [p for p in perms if p.strip() not in s]
    if missing_perms:
        s = s.replace("<application", "\n".join(missing_perms) + "\n    <application", 1)

    svc_decl = (
        '        <service\n'
        '            android:name=".AudioKeepAliveService"\n'
        '            android:exported="false"\n'
        '            android:foregroundServiceType="mediaPlayback" />\n'
    )
    if "AudioKeepAliveService" not in s:
        s = s.replace("</application>", svc_decl + "    </application>", 1)
    open(MANIFEST, "w", encoding="utf-8").write(s)
    print("Patched AndroidManifest.xml with Foreground Media Service + WakeLock + WifiLock.")

    # 2. Write AudioKeepAliveService.java & upgraded MainActivity.java
    for ma in glob.glob("android/app/src/main/java/**/MainActivity.java", recursive=True):
        pkg_dir = os.path.dirname(ma)
        orig = open(ma, "r", encoding="utf-8").read()
        m = re.search(r"package\s+([A-Za-z0-9_.]+);", orig)
        pkg = m.group(1) if m else "de.lauju.hoerspiele"
        svc_path = os.path.join(pkg_dir, "AudioKeepAliveService.java")
        open(svc_path, "w", encoding="utf-8").write(SERVICE_JAVA.format(pkg=pkg))
        open(ma, "w", encoding="utf-8").write(MAIN_ACTIVITY_JAVA.format(pkg=pkg))
        print(f"Wrote {svc_path} and upgraded {ma} (package={pkg}).")


if __name__ == "__main__":
    main()
