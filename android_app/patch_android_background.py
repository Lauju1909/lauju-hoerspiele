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

    @Override
    public void onCreate() {{
        super.onCreate();
        createChannel();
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

    // IMPORTANT: Do NOT call audioManager.requestAudioFocus() here!
    // Chromium Android WebView manages its own AudioFocus for HTML5 <audio>;
    // requesting AUDIOFOCUS_GAIN from this service steals focus from WebView
    // and causes <audio> to pause immediately after ~0.3s!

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

import android.Manifest;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.webkit.JavascriptInterface;
import com.getcapacitor.BridgeActivity;
import java.lang.ref.WeakReference;
import java.util.ArrayList;
import org.json.JSONObject;

public class MainActivity extends BridgeActivity {{
    private static WeakReference<MainActivity> activeInstance = new WeakReference<>(null);
    private volatile boolean isAudioPlaying = false;
    private volatile boolean hasEverPlayed = false;

    // Native hands-free SpeechRecognizer state (works reliably in Android WebView!)
    private SpeechRecognizer speechRecognizer = null;
    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private volatile boolean wakeListening = false;
    private volatile boolean singleListening = false;
    private volatile boolean pendingWakeStart = false;
    private volatile boolean pendingSingleStart = false;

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

    private void evalJs(String js) {{
        runOnUiThread(() -> {{
            try {{
                if (this.bridge != null && this.bridge.getWebView() != null) {{
                    this.bridge.getWebView().evaluateJavascript(js, null);
                }}
            }} catch (Exception ignored) {{}}
        }});
    }}

    private void emitSpeechResult(String text, boolean isFinal, boolean isSingle) {{
        String q = JSONObject.quote(text != null ? text : "");
        evalJs("window.laujuNativeSpeechResult && window.laujuNativeSpeechResult(" + q + "," + isFinal + "," + isSingle + ");");
    }}

    private void emitSpeechStatus(String msg) {{
        String q = JSONObject.quote(msg != null ? msg : "");
        evalJs("window.laujuNativeSpeechStatus && window.laujuNativeSpeechStatus(" + q + ");");
    }}

    private boolean hasMicPermission() {{
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.M) return true;
        return checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED;
    }}

    private void stopNativeRecognizerInternal() {{
        mainHandler.removeCallbacks(restartWakeRunnable);
        if (speechRecognizer != null) {{
            try {{ speechRecognizer.cancel(); }} catch (Exception ignored) {{}}
            try {{ speechRecognizer.destroy(); }} catch (Exception ignored) {{}}
            speechRecognizer = null;
        }}
    }}

    private final Runnable restartWakeRunnable = new Runnable() {{
        @Override
        public void run() {{
            if (wakeListening && !singleListening) {{
                startNativeRecognizerInternal(false);
            }}
        }}
    }};

    private void scheduleWakeRestart(long delayMs) {{
        mainHandler.removeCallbacks(restartWakeRunnable);
        if (wakeListening && !singleListening) {{
            mainHandler.postDelayed(restartWakeRunnable, delayMs);
        }}
    }}

    private void startNativeRecognizerInternal(boolean isSingle) {{
        runOnUiThread(() -> {{
            try {{
                if (!hasMicPermission()) {{
                    if (isSingle) pendingSingleStart = true;
                    else pendingWakeStart = true;
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {{
                        requestPermissions(new String[]{{Manifest.permission.RECORD_AUDIO}}, 1910);
                    }}
                    return;
                }}
                if (!SpeechRecognizer.isRecognitionAvailable(this)) {{
                    emitSpeechStatus("Spracherkennung ist auf diesem Android-Gerät nicht installiert.");
                    return;
                }}
                stopNativeRecognizerInternal();
                speechRecognizer = SpeechRecognizer.createSpeechRecognizer(this);
                speechRecognizer.setRecognitionListener(new RecognitionListener() {{
                    @Override public void onReadyForSpeech(Bundle params) {{
                        if (isSingle) {{
                            emitSpeechStatus("Ich höre zu – sprich jetzt deinen Befehl …");
                            evalJs("window.laujuNativeSpeechState && window.laujuNativeSpeechState(true, true);");
                        }} else {{
                            emitSpeechStatus("Hört dauerhaft ohne Knopf auf dein Aktivierungswort …");
                        }}
                    }}
                    @Override public void onBeginningOfSpeech() {{}}
                    @Override public void onRmsChanged(float rmsdB) {{}}
                    @Override public void onBufferReceived(byte[] buffer) {{}}
                    @Override public void onEndOfSpeech() {{
                        if (isSingle) {{
                            evalJs("window.laujuNativeSpeechState && window.laujuNativeSpeechState(false, true);");
                        }}
                    }}
                    @Override public void onError(int error) {{
                        if (isSingle) {{
                            singleListening = false;
                            evalJs("window.laujuNativeSpeechState && window.laujuNativeSpeechState(false, true);");
                            if (error == SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS) {{
                                emitSpeechStatus("Mikrofon-Berechtigung fehlt.");
                            }} else {{
                                emitSpeechStatus("Nichts verstanden – tippe erneut oder sag dein Aktivierungswort.");
                            }}
                            if (wakeListening) scheduleWakeRestart(500);
                        }} else {{
                            if (error == SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS) {{
                                wakeListening = false;
                                emitSpeechStatus("Mikrofon-Berechtigung fehlt.");
                            }} else {{
                                long delay = (error == SpeechRecognizer.ERROR_RECOGNIZER_BUSY || error == SpeechRecognizer.ERROR_CLIENT) ? 900 : 400;
                                scheduleWakeRestart(delay);
                            }}
                        }}
                    }}
                    @Override public void onResults(Bundle results) {{
                        ArrayList<String> list = results != null ? results.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION) : null;
                        String best = (list != null && !list.isEmpty()) ? list.get(0) : "";
                        if (isSingle) {{
                            singleListening = false;
                            evalJs("window.laujuNativeSpeechState && window.laujuNativeSpeechState(false, true);");
                            emitSpeechResult(best, true, true);
                            if (wakeListening) scheduleWakeRestart(600);
                        }} else {{
                            if (!best.isEmpty()) emitSpeechResult(best, true, false);
                            scheduleWakeRestart(350);
                        }}
                    }}
                    @Override public void onPartialResults(Bundle partialResults) {{
                        ArrayList<String> list = partialResults != null ? partialResults.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION) : null;
                        if (!isSingle && list != null && !list.isEmpty()) {{
                            String part = list.get(0);
                            if (part != null && !part.isEmpty()) {{
                                emitSpeechResult(part, false, false);
                            }}
                        }}
                    }}
                    @Override public void onEvent(int eventType, Bundle params) {{}}
                }});
                Intent intent = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
                intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
                intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE, "de-DE");
                intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_PREFERENCE, "de-DE");
                intent.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, !isSingle);
                intent.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 1);
                intent.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_COMPLETE_SILENCE_LENGTH_MILLIS, 1600L);
                intent.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_POSSIBLY_COMPLETE_SILENCE_LENGTH_MILLIS, 1400L);
                speechRecognizer.startListening(intent);
            }} catch (Exception e) {{
                if (wakeListening && !isSingle) scheduleWakeRestart(1200);
            }}
        }});
    }}

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {{
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == 1910 && grantResults != null && grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED) {{
            if (pendingSingleStart) {{
                pendingSingleStart = false;
                singleListening = true;
                startNativeRecognizerInternal(true);
            }} else if (pendingWakeStart || wakeListening) {{
                pendingWakeStart = false;
                wakeListening = true;
                startNativeRecognizerInternal(false);
            }}
        }}
    }}

    public class LaujuNativeBridge {{
        @JavascriptInterface
        public void requestMicPermission() {{
            runOnUiThread(() -> {{
                try {{
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M && !hasMicPermission()) {{
                        requestPermissions(new String[]{{Manifest.permission.RECORD_AUDIO}}, 1910);
                    }}
                }} catch (Exception ignored) {{}}
            }});
        }}

        @JavascriptInterface
        public void startWakeListening() {{
            wakeListening = true;
            singleListening = false;
            startNativeRecognizerInternal(false);
        }}

        @JavascriptInterface
        public void stopWakeListening() {{
            wakeListening = false;
            singleListening = false;
            runOnUiThread(() -> stopNativeRecognizerInternal());
        }}

        @JavascriptInterface
        public void startSingleVoiceCommand() {{
            singleListening = true;
            startNativeRecognizerInternal(true);
        }}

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
        wakeListening = false;
        stopNativeRecognizerInternal();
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
        '    <uses-permission android:name="android.permission.RECORD_AUDIO" />',
        '    <uses-permission android:name="android.permission.MODIFY_AUDIO_SETTINGS" />',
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
    queries_decl = (
        '    <queries>\n'
        '        <intent>\n'
        '            <action android:name="android.speech.RecognitionService" />\n'
        '        </intent>\n'
        '    </queries>\n'
    )
    if "android.speech.RecognitionService" not in s:
        s = s.replace("</manifest>", queries_decl + "</manifest>", 1)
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
