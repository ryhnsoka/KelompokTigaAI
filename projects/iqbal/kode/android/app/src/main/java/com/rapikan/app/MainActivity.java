package com.rapikan.app;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Context;
import android.content.DialogInterface;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.KeyEvent;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.PermissionRequest;

import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;

import java.io.ByteArrayOutputStream;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

import org.json.JSONObject;

public class MainActivity extends Activity {
    private WebView webView;
    private ValueCallback<Uri[]> fileCallback;
    private static final int REQ_NOTIF = 2001;
    private static final int REQ_PHOTO = 2002;
    private static final int REQ_SAVE_FILE = 2003;
    private static final int REQ_RESTORE_FILE = 2004;
    private static final int MAX_RESTORE_BYTES = 50 * 1024 * 1024;
    private String pendingSaveContent;
    private String pendingSaveFileName;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        WebView.setWebContentsDebuggingEnabled(false);

        webView = new WebView(this);
        setContentView(webView);

        WebSettings s = webView.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(true);
        s.setAllowContentAccess(true);
        s.setAllowFileAccessFromFileURLs(false);
        s.setAllowUniversalAccessFromFileURLs(false);
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);

        webView.addJavascriptInterface(new RapiKanBridge(this), "RapiKanNative");

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return false;
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView wv, ValueCallback<Uri[]> filePathCallback, FileChooserParams fileChooserParams) {
                fileCallback = filePathCallback;
                Intent intent;
                try {
                    intent = fileChooserParams.createIntent();
                } catch (Exception e) {
                    fileCallback = null;
                    return false;
                }
                try {
                    startActivityForResult(intent, 1001);
                } catch (Exception e) {
                    fileCallback = null;
                    return false;
                }
                return true;
            }

            @Override
            public void onPermissionRequest(PermissionRequest request) {
                request.grant(request.getResources());
            }
        });

        webView.loadUrl("file:///android_asset/index.html");
    }

    public void requestNotificationPermissionFromJs() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            if (ContextCompat.checkSelfPermission(this, android.Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
                ActivityCompat.requestPermissions(this, new String[]{android.Manifest.permission.POST_NOTIFICATIONS}, REQ_NOTIF);
            }
        }
    }

    public void pickProfilePhotoFromJs() {
        Intent intent;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            intent = new Intent(MediaStore.ACTION_PICK_IMAGES);
            intent.setType("image/*");
        } else {
            intent = new Intent(Intent.ACTION_PICK, MediaStore.Images.Media.EXTERNAL_CONTENT_URI);
        }
        try {
            startActivityForResult(intent, REQ_PHOTO);
        } catch (Exception e) {
            evaluateJs("if(window.onProfilePhotoError){window.onProfilePhotoError('Gagal membuka pemilih foto');}");
        }
    }

    public void saveFileFromJs(String fileName, String mimeType, String content) {
        if (content == null) {
            evaluateJs("if(window.onNativeFileSaved){window.onNativeFileSaved(false,'Konten file kosong');}");
            return;
        }
        String safeName = (fileName == null || fileName.trim().isEmpty()) ? "rapikan-export.txt" : fileName.trim();
        String safeMime = (mimeType == null || mimeType.trim().isEmpty()) ? "*/*" : mimeType.trim();
        pendingSaveContent = content;
        pendingSaveFileName = safeName;
        Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType(safeMime);
        intent.putExtra(Intent.EXTRA_TITLE, safeName);
        try {
            startActivityForResult(intent, REQ_SAVE_FILE);
        } catch (Exception e) {
            pendingSaveContent = null;
            pendingSaveFileName = null;
            evaluateJs("if(window.onNativeFileSaved){window.onNativeFileSaved(false,'Gagal membuka penyimpan file');}");
        }
    }

    public void pickRestoreFileFromJs() {
        Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType("*/*");
        intent.putExtra(Intent.EXTRA_MIME_TYPES, new String[]{"application/json", "text/json", "text/plain"});
        try {
            startActivityForResult(intent, REQ_RESTORE_FILE);
        } catch (Exception e) {
            evaluateJs("if(window.onNativeRestoreFileError){window.onNativeRestoreFileError('Gagal membuka pemilih file');}");
        }
    }

    private void evaluateJs(String js) {
        if (webView != null) {
            webView.evaluateJavascript(js, null);
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == 1001 && fileCallback != null) {
            Uri[] results = null;
            if (resultCode == RESULT_OK && data != null) {
                if (data.getClipData() != null) {
                    int count = data.getClipData().getItemCount();
                    results = new Uri[count];
                    for (int i = 0; i < count; i++) {
                        results[i] = data.getClipData().getItemAt(i).getUri();
                    }
                } else if (data.getData() != null) {
                    results = new Uri[]{ data.getData() };
                }
            }
            fileCallback.onReceiveValue(results);
            fileCallback = null;
            return;
        }

        if (requestCode == REQ_PHOTO) {
            if (resultCode != RESULT_OK || data == null || data.getData() == null) {
                evaluateJs("if(window.onProfilePhotoCancelled){window.onProfilePhotoCancelled();}");
                return;
            }
            handleProfilePhoto(data.getData());
            return;
        }

        if (requestCode == REQ_SAVE_FILE) {
            final String contentToWrite = pendingSaveContent;
            final String savedName = pendingSaveFileName != null ? pendingSaveFileName : "file";
            pendingSaveContent = null;
            pendingSaveFileName = null;
            if (resultCode != RESULT_OK || data == null || data.getData() == null) {
                evaluateJs("if(window.onNativeFileSaved){window.onNativeFileSaved(false,'cancelled');}");
                return;
            }
            if (contentToWrite == null) {
                evaluateJs("if(window.onNativeFileSaved){window.onNativeFileSaved(false,'Data ekspor tidak tersedia');}");
                return;
            }
            final Uri targetUri = data.getData();
            new Thread(new Runnable() {
                @Override
                public void run() {
                    try (OutputStream os = getContentResolver().openOutputStream(targetUri)) {
                        if (os == null) throw new Exception("OutputStream null");
                        os.write(contentToWrite.getBytes(StandardCharsets.UTF_8));
                        os.flush();
                        runOnUiThread(new Runnable() {
                            @Override
                            public void run() {
                                evaluateJs("if(window.onNativeFileSaved){window.onNativeFileSaved(true," + JSONObject.quote(savedName) + ");}");
                            }
                        });
                    } catch (Exception e) {
                        runOnUiThread(new Runnable() {
                            @Override
                            public void run() {
                                evaluateJs("if(window.onNativeFileSaved){window.onNativeFileSaved(false,'Gagal menyimpan file');}");
                            }
                        });
                    }
                }
            }).start();
            return;
        }

        if (requestCode == REQ_RESTORE_FILE) {
            if (resultCode != RESULT_OK || data == null || data.getData() == null) {
                evaluateJs("if(window.onNativeRestoreFileCancelled){window.onNativeRestoreFileCancelled();}");
                return;
            }
            final Uri sourceUri = data.getData();
            new Thread(new Runnable() {
                @Override
                public void run() {
                    try (InputStream is = getContentResolver().openInputStream(sourceUri)) {
                        if (is == null) throw new Exception("InputStream null");
                        ByteArrayOutputStream baos = new ByteArrayOutputStream();
                        byte[] buf = new byte[8192];
                        int total = 0;
                        int n;
                        while ((n = is.read(buf)) != -1) {
                            total += n;
                            if (total > MAX_RESTORE_BYTES) throw new Exception("File terlalu besar");
                            baos.write(buf, 0, n);
                        }
                        final String text = new String(baos.toByteArray(), StandardCharsets.UTF_8);
                        runOnUiThread(new Runnable() {
                            @Override
                            public void run() {
                                evaluateJs("if(window.onNativeRestoreFilePicked){window.onNativeRestoreFilePicked(" + JSONObject.quote(text) + ");}");
                            }
                        });
                    } catch (Exception e) {
                        runOnUiThread(new Runnable() {
                            @Override
                            public void run() {
                                evaluateJs("if(window.onNativeRestoreFileError){window.onNativeRestoreFileError('Gagal membaca file cadangan');}");
                            }
                        });
                    }
                }
            }).start();
        }
    }

    private void handleProfilePhoto(Uri uri) {
        try {
            InputStream is = getContentResolver().openInputStream(uri);
            Bitmap bitmap = BitmapFactory.decodeStream(is);
            if (is != null) is.close();
            if (bitmap == null) {
                evaluateJs("if(window.onProfilePhotoError){window.onProfilePhotoError('Foto tidak dapat dibaca');}");
                return;
            }
            int max = 300;
            float scale = Math.min(1f, max / (float) Math.max(bitmap.getWidth(), bitmap.getHeight()));
            int w = Math.round(bitmap.getWidth() * scale);
            int h = Math.round(bitmap.getHeight() * scale);
            Bitmap resized = Bitmap.createScaledBitmap(bitmap, w, h, true);
            ByteArrayOutputStream baos = new ByteArrayOutputStream();
            resized.compress(Bitmap.CompressFormat.JPEG, 85, baos);
            byte[] bytes = baos.toByteArray();
            // persist to internal storage
            FileOutputStream fos = openFileOutput("profile_photo.jpg", Context.MODE_PRIVATE);
            fos.write(bytes);
            fos.close();
            String b64 = Base64.encodeToString(bytes, Base64.NO_WRAP);
            String dataUrl = "data:image/jpeg;base64," + b64;
            evaluateJs("if(window.onProfilePhotoPicked){window.onProfilePhotoPicked('" + dataUrl + "');}");
        } catch (Exception e) {
            evaluateJs("if(window.onProfilePhotoError){window.onProfilePhotoError('Gagal menyimpan foto');}");
        }
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == REQ_NOTIF) {
            boolean granted = grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED;
            if (!granted) {
                new AlertDialog.Builder(this)
                        .setTitle("Izin Notifikasi")
                        .setMessage("Notifikasi RapiKan dinonaktifkan. Pengingat tidak akan muncul. Anda dapat mengaktifkannya di Pengaturan aplikasi.")
                        .setPositiveButton("OK", new DialogInterface.OnClickListener() {
                            @Override
                            public void onClick(DialogInterface dialog, int which) { dialog.dismiss(); }
                        })
                        .show();
            }
        }
    }

    @Override
    public boolean onKeyDown(int keyCode, KeyEvent event) {
        if (keyCode == KeyEvent.KEYCODE_BACK && webView.canGoBack()) {
            webView.goBack();
            return true;
        }
        return super.onKeyDown(keyCode, event);
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }
}