#!/usr/bin/env python3
"""
Patches the generated Capacitor Android project with:
1. AudioKeepAliveService:
   - Real Android Foreground Service (FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK) with PARTIAL_WAKE_LOCK & WifiLock.
   - Native Android MediaSession + PlaybackState + MediaMetadata + Notification.MediaStyle so Bluetooth headphones,
     wired headset buttons (KEYCODE_HEADSETHOOK / KEYCODE_MEDIA_PLAY_PAUSE), lock-screen controls & car radios
     control Play/Pause/Next/Prev just like YouTube & Spotify!
   - ACTION_AUDIO_BECOMING_NOISY receiver (auto-pause when headphones are disconnected).
2. MainActivity.java JavascriptInterface (`window.LaujuNative.setPlaying(boolean, String)`)
   + static `dispatchMediaAction(String)` calling `window.laujuMediaAction(action)` in WebView.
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
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.ServiceInfo;
import android.media.AudioAttributes;
import android.media.AudioFocusRequest;
import android.media.AudioManager;
import android.media.MediaMetadata;
import android.media.session.MediaSession;
import android.media.session.PlaybackState;
import android.net.wifi.WifiManager;
import android.os.Build;
import android.os.IBinder;
import android.os.PowerManager;
import android.view.KeyEvent;

public class AudioKeepAliveService extends Service {{
    private static final String CHANNEL_ID = "lauju_audio_playback";
    private static final int NOTIF_ID = 1909;
    private static final String ACTION_TOGGLE = "de.lauju.hoerspiele.ACTION_TOGGLE";
    private static final String ACTION_NEXT = "de.lauju.hoerspiele.ACTION_NEXT";
    private static final String ACTION_PREV = "de.lauju.hoerspiele.ACTION_PREV";

    private PowerManager.WakeLock wakeLock;
    private WifiManager.WifiLock wifiLock;
    private MediaSession mediaSession;
    private AudioManager audioManager;
    private AudioFocusRequest focusRequest;
    private boolean currentPlaying = false;
    private String currentTitle = "Laujus Hörspiele";
    private boolean noisyRegistered = false;

    private final BroadcastReceiver noisyReceiver = new BroadcastReceiver() {{
        @Override
        public void onReceive(Context context, Intent intent) {{
            if (AudioManager.ACTION_AUDIO_BECOMING_NOISY.equals(intent.getAction())) {{
                MainActivity.dispatchMediaAction("pause");
            }}
        }}
    }};

    private final AudioManager.OnAudioFocusChangeListener focusListener = focusChange -> {{
        if (focusChange == AudioManager.AUDIOFOCUS_LOSS || focusChange == AudioManager.AUDIOFOCUS_LOSS_TRANSIENT) {{
            MainActivity.dispatchMediaAction("pause");
        }}
    }};

    @Override
    public void onCreate() {{
        super.onCreate();
        createChannel();
        audioManager = (AudioManager) getSystemService(Context.AUDIO_SERVICE);
        setupMediaSession();
        try {{
            IntentFilter f = new IntentFilter(AudioManager.ACTION_AUDIO_BECOMING_NOISY);
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {{
                registerReceiver(noisyReceiver, f, Context.RECEIVER_NOT_EXPORTED);
            }} else {{
                registerReceiver(noisyReceiver, f);
            }}
            noisyRegistered = true;
        }} catch (Exception ignored) {{}}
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

    private void setupMediaSession() {{
        mediaSession = new MediaSession(this, "LaujusHoerspieleSession");
        mediaSession.setFlags(
                MediaSession.FLAG_HANDLES_MEDIA_BUTTONS | MediaSession.FLAG_HANDLES_TRANSPORT_CONTROLS
        );
        mediaSession.setCallback(new MediaSession.Callback() {{
            @Override
            public void onPlay() {{
                MainActivity.dispatchMediaAction("play");
            }}

            @Override
            public void onPause() {{
                MainActivity.dispatchMediaAction("pause");
            }}

            @Override
            public void onStop() {{
                MainActivity.dispatchMediaAction("pause");
            }}

            @Override
            public void onSkipToNext() {{
                MainActivity.dispatchMediaAction("next");
            }}

            @Override
            public void onSkipToPrevious() {{
                MainActivity.dispatchMediaAction("prev");
            }}

            @Override
            public void onFastForward() {{
                MainActivity.dispatchMediaAction("ff");
            }}

            @Override
            public void onRewind() {{
                MainActivity.dispatchMediaAction("rw");
            }}

            @Override
            public boolean onMediaButtonEvent(Intent mediaButtonIntent) {{
                KeyEvent ke = mediaButtonIntent.getParcelableExtra(Intent.EXTRA_KEY_EVENT);
                if (ke != null && ke.getAction() == KeyEvent.ACTION_DOWN) {{
                    int code = ke.getKeyCode();
                    if (code == KeyEvent.KEYCODE_HEADSETHOOK || code == KeyEvent.KEYCODE_MEDIA_PLAY_PAUSE) {{
                        MainActivity.dispatchMediaAction("toggle");
                        return true;
                    }} else if (code == KeyEvent.KEYCODE_MEDIA_PLAY) {{
                        MainActivity.dispatchMediaAction("play");
                        return true;
                    }} else if (code == KeyEvent.KEYCODE_MEDIA_PAUSE || code == KeyEvent.KEYCODE_MEDIA_STOP) {{
                        MainActivity.dispatchMediaAction("pause");
                        return true;
                    }} else if (code == KeyEvent.KEYCODE_MEDIA_NEXT) {{
                        MainActivity.dispatchMediaAction("next");
                        return true;
                    }} else if (code == KeyEvent.KEYCODE_MEDIA_PREVIOUS) {{
                        MainActivity.dispatchMediaAction("prev");
                        return true;
                    }}
                }}
                return super.onMediaButtonEvent(mediaButtonIntent);
            }}
        }});
        mediaSession.setActive(true);
    }}

    private void requestFocus() {{
        if (audioManager == null) return;
        try {{
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {{
                AudioAttributes attrs = new AudioAttributes.Builder()
                        .setUsage(AudioAttributes.USAGE_MEDIA)
                        .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH)
                        .build();
                focusRequest = new AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN)
                        .setAudioAttributes(attrs)
                        .setOnAudioFocusChangeListener(focusListener)
                        .build();
                audioManager.requestAudioFocus(focusRequest);
            }} else {{
                audioManager.requestAudioFocus(focusListener, AudioManager.STREAM_MUSIC, AudioManager.AUDIOFOCUS_GAIN);
            }}
        }} catch (Exception ignored) {{}}
    }}

    private void updateSessionState(boolean playing, String title) {{
        if (mediaSession == null) return;
        long actions = PlaybackState.ACTION_PLAY_PAUSE
                | PlaybackState.ACTION_PLAY
                | PlaybackState.ACTION_PAUSE
                | PlaybackState.ACTION_STOP
                | PlaybackState.ACTION_SKIP_TO_NEXT
                | PlaybackState.ACTION_SKIP_TO_PREVIOUS
                | PlaybackState.ACTION_FAST_FORWARD
                | PlaybackState.ACTION_REWIND;
        PlaybackState state = new PlaybackState.Builder()
                .setActions(actions)
                .setState(playing ? PlaybackState.STATE_PLAYING : PlaybackState.STATE_PAUSED,
                        PlaybackState.PLAYBACK_POSITION_UNKNOWN, playing ? 1.0f : 0.0f)
                .build();
        mediaSession.setPlaybackState(state);
        MediaMetadata meta = new MediaMetadata.Builder()
                .putString(MediaMetadata.METADATA_KEY_TITLE, title)
                .putString(MediaMetadata.METADATA_KEY_ARTIST, "Lauju")
                .putString(MediaMetadata.METADATA_KEY_ALBUM, "Laujus Hörspiele")
                .build();
        mediaSession.setMetadata(meta);
        mediaSession.setActive(true);
    }}

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {{
        if (intent != null && intent.getAction() != null) {{
            String act = intent.getAction();
            if (ACTION_TOGGLE.equals(act)) {{
                MainActivity.dispatchMediaAction("toggle");
                return START_STICKY;
            }} else if (ACTION_NEXT.equals(act)) {{
                MainActivity.dispatchMediaAction("next");
                return START_STICKY;
            }} else if (ACTION_PREV.equals(act)) {{
                MainActivity.dispatchMediaAction("prev");
                return START_STICKY;
            }}
        }}
        if (intent != null && intent.hasExtra("playing")) {{
            currentPlaying = intent.getBooleanExtra("playing", true);
        }} else {{
            currentPlaying = true;
        }}
        String t = intent != null ? intent.getStringExtra("title") : null;
        if (t != null && !t.isEmpty()) {{
            currentTitle = t;
        }}
        if (currentPlaying) {{
            requestFocus();
        }}
        updateSessionState(currentPlaying, currentTitle);

        Intent launchIntent = new Intent(this, MainActivity.class);
        launchIntent.setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        int piFlags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {{
            piFlags |= PendingIntent.FLAG_IMMUTABLE;
        }}
        PendingIntent contentPi = PendingIntent.getActivity(this, 0, launchIntent, piFlags);

        PendingIntent prevPi = PendingIntent.getService(this, 1, new Intent(this, AudioKeepAliveService.class).setAction(ACTION_PREV), piFlags);
        PendingIntent togglePi = PendingIntent.getService(this, 2, new Intent(this, AudioKeepAliveService.class).setAction(ACTION_TOGGLE), piFlags);
        PendingIntent nextPi = PendingIntent.getService(this, 3, new Intent(this, AudioKeepAliveService.class).setAction(ACTION_NEXT), piFlags);

        Notification.Builder nb = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                ? new Notification.Builder(this, CHANNEL_ID)
                : new Notification.Builder(this);

        nb.setContentTitle("Laujus Hörspiele")
                .setContentText(currentTitle)
                .setSmallIcon(currentPlaying ? android.R.drawable.ic_media_play : android.R.drawable.ic_media_pause)
                .setOngoing(currentPlaying)
                .setContentIntent(contentPi)
                .addAction(android.R.drawable.ic_media_previous, "Zurück", prevPi)
                .addAction(currentPlaying ? android.R.drawable.ic_media_pause : android.R.drawable.ic_media_play,
                        currentPlaying ? "Pause" : "Abspielen", togglePi)
                .addAction(android.R.drawable.ic_media_next, "Weiter", nextPi);

        if (mediaSession != null) {{
            Notification.MediaStyle style = new Notification.MediaStyle()
                    .setMediaSession(mediaSession.getSessionToken())
                    .setShowActionsInCompactView(0, 1, 2);
            nb.setStyle(style);
        }}

        Notification notif = nb.build();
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
            ch.setDescription("Hält die Hörspiel-Wiedergabe und Kopfhörer-Steuerung im Hintergrund aktiv");
            ch.setSound(null, null);
            NotificationManager nm = getSystemService(NotificationManager.class);
            if (nm != null) nm.createNotificationChannel(ch);
        }}
    }}

    @Override
    public void onDestroy() {{
        try {{
            if (noisyRegistered) {{
                unregisterReceiver(noisyReceiver);
                noisyRegistered = false;
            }}
        }} catch (Exception ignored) {{}}
        try {{
            if (mediaSession != null) {{
                mediaSession.setActive(false);
                mediaSession.release();
            }}
        }} catch (Exception ignored) {{}}
        try {{
            if (audioManager != null && Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && focusRequest != null) {{
                audioManager.abandonAudioFocusRequest(focusRequest);
            }}
        }} catch (Exception ignored) {{}}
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
import java.lang.ref.WeakReference;

public class MainActivity extends BridgeActivity {{
    private static WeakReference<MainActivity> activeInstance = new WeakReference<>(null);
    private volatile boolean isAudioPlaying = false;
    private volatile boolean hasEverPlayed = false;

    public static void dispatchMediaAction(String action) {{
        MainActivity act = activeInstance.get();
        if (act == null) return;
        act.runOnUiThread(() -> {{
            try {{
                if (act.bridge != null && act.bridge.getWebView() != null) {{
                    act.bridge.getWebView().onResume();
                    act.bridge.getWebView().resumeTimers();
                    act.bridge.getWebView().evaluateJavascript(
                            "window.laujuMediaAction && window.laujuMediaAction('" + action + "');",
                            null
                    );
                }}
            }} catch (Exception ignored) {{}}
        }});
    }}

    public class LaujuNativeBridge {{
        @JavascriptInterface
        public void setPlaying(boolean playing, String title) {{
            isAudioPlaying = playing;
            if (playing) hasEverPlayed = true;
            runOnUiThread(() -> {{
                try {{
                    if (!playing && !hasEverPlayed) return;
                    Intent svc = new Intent(MainActivity.this, AudioKeepAliveService.class);
                    svc.putExtra("playing", playing);
                    svc.putExtra("title", title != null ? title : "Laujus Hörspiele");
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {{
                        startForegroundService(svc);
                    }} else {{
                        startService(svc);
                    }}
                }} catch (Exception ignored) {{}}
            }});
        }}
    }}

    @Override
    public void onCreate(Bundle savedInstanceState) {{
        super.onCreate(savedInstanceState);
        activeInstance = new WeakReference<>(this);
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
        if ((isAudioPlaying || hasEverPlayed) && this.bridge != null && this.bridge.getWebView() != null) {{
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
        print(f"Wrote {svc_path} and upgraded {ma} (package={pkg}) with native MediaSession + Headphone Play/Pause!")


if __name__ == "__main__":
    main()
