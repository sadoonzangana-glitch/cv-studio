package com.iraqrun.cvstudio;

import android.annotation.SuppressLint;
import android.content.ClipData;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.print.PrintAttributes;
import android.print.PrintDocumentAdapter;
import android.print.PrintManager;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;

import androidx.activity.OnBackPressedCallback;
import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.contract.ActivityResultContracts;
import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.appcompat.app.AlertDialog;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.content.FileProvider;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import androidx.webkit.WebViewAssetLoader;

import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.util.ArrayList;
import java.util.List;

public class MainActivity extends AppCompatActivity {

    private static final String APP_ORIGIN = "https://appassets.androidplatform.net";
    private static final String START_URL = APP_ORIGIN + "/assets/www/index.html?app=android";

    private FrameLayout rootLayout;
    private WebView webView;
    private ValueCallback<Uri[]> filePathCallback;
    private long lastBackPressMs = 0L;
    private boolean currentDarkMode = false;

    private final ActivityResultLauncher<Intent> fileChooserLauncher =
            registerForActivityResult(new ActivityResultContracts.StartActivityForResult(), result -> {
                if (filePathCallback == null) return;
                Uri[] results = null;
                if (result.getResultCode() == RESULT_OK && result.getData() != null) {
                    Intent data = result.getData();
                    ClipData clipData = data.getClipData();
                    if (clipData != null && clipData.getItemCount() > 0) {
                        results = new Uri[clipData.getItemCount()];
                        for (int i = 0; i < clipData.getItemCount(); i++) {
                            results[i] = clipData.getItemAt(i).getUri();
                        }
                    } else if (data.getData() != null) {
                        results = new Uri[]{data.getData()};
                    }
                }
                filePathCallback.onReceiveValue(results);
                filePathCallback = null;
            });

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(@Nullable Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        rootLayout = new FrameLayout(this);
        rootLayout.setLayoutParams(new ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
        ));
        rootLayout.setBackgroundColor(Color.parseColor("#F8FAFC"));

        webView = new WebView(this);
        webView.setLayoutParams(new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT,
                FrameLayout.LayoutParams.MATCH_PARENT
        ));
        rootLayout.addView(webView);
        setContentView(rootLayout);

        // Apply safe insets for Android 15/16 edge-to-edge + soft keyboard
        ViewCompat.setOnApplyWindowInsetsListener(rootLayout, (v, insets) -> {
            Insets bars = insets.getInsets(
                    WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.ime()
            );
            v.setPadding(bars.left, bars.top, bars.right, bars.bottom);
            return insets;
        });

        applySystemBarTheme(false);

        final WebViewAssetLoader assetLoader = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setAllowFileAccess(true);
        settings.setAllowContentAccess(true);
        settings.setLoadWithOverviewMode(true);
        settings.setUseWideViewPort(true);
        settings.setBuiltInZoomControls(true);
        settings.setDisplayZoomControls(false);
        settings.setSupportZoom(true);
        settings.setCacheMode(WebSettings.LOAD_DEFAULT);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_COMPATIBILITY_MODE);

        webView.addJavascriptInterface(new AndroidBridge(), "AndroidBridge");

        webView.setWebViewClient(new WebViewClient() {
            @Nullable
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                return assetLoader.shouldInterceptRequest(request.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                String scheme = uri.getScheme() != null ? uri.getScheme().toLowerCase() : "";
                String host = uri.getHost() != null ? uri.getHost().toLowerCase() : "";

                if ("appassets.androidplatform.net".equals(host)) {
                    return false;
                }
                if ("http".equals(scheme) || "https".equals(scheme)
                        || "mailto".equals(scheme) || "tel".equals(scheme)) {
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW, uri));
                    } catch (Exception ignored) {
                    }
                    return true;
                }
                return false;
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                super.onPageFinished(view, url);
                injectAndroidBridge(view);
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(
                    WebView webView,
                    ValueCallback<Uri[]> filePathCallback,
                    FileChooserParams fileChooserParams
            ) {
                if (MainActivity.this.filePathCallback != null) {
                    MainActivity.this.filePathCallback.onReceiveValue(null);
                }
                MainActivity.this.filePathCallback = filePathCallback;

                Intent intent = new Intent(Intent.ACTION_GET_CONTENT);
                intent.addCategory(Intent.CATEGORY_OPENABLE);
                intent.setType("*/*");

                String[] acceptTypes = fileChooserParams.getAcceptTypes();
                List<String> mimeTypes = new ArrayList<>();
                if (acceptTypes != null) {
                    for (String raw : acceptTypes) {
                        if (raw == null || raw.trim().isEmpty()) continue;
                        for (String part : raw.split(",")) {
                            String t = part.trim().toLowerCase();
                            if (t.isEmpty()) continue;
                            if (t.equals(".pdf")) mimeTypes.add("application/pdf");
                            else if (t.equals(".docx")) mimeTypes.add("application/vnd.openxmlformats-officedocument.wordprocessingml.document");
                            else if (t.equals(".doc")) mimeTypes.add("application/msword");
                            else if (t.equals(".xlsx")) mimeTypes.add("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
                            else if (t.equals(".xls")) mimeTypes.add("application/vnd.ms-excel");
                            else if (t.equals(".csv")) mimeTypes.add("text/csv");
                            else if (t.equals(".txt")) mimeTypes.add("text/plain");
                            else if (t.equals(".json")) mimeTypes.add("application/json");
                            else if (t.contains("/")) mimeTypes.add(t);
                        }
                    }
                }
                if (mimeTypes.size() == 1) {
                    intent.setType(mimeTypes.get(0));
                } else if (mimeTypes.size() > 1) {
                    intent.setType("*/*");
                    intent.putExtra(Intent.EXTRA_MIME_TYPES, mimeTypes.toArray(new String[0]));
                }
                if (fileChooserParams.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE) {
                    intent.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
                }

                try {
                    fileChooserLauncher.launch(Intent.createChooser(intent, "Select File"));
                    return true;
                } catch (Exception e) {
                    MainActivity.this.filePathCallback = null;
                    return false;
                }
            }
        });

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                webView.evaluateJavascript(
                        "(function(){return window.__androidHandleBack ? window.__androidHandleBack() : false;})()",
                        val -> {
                            if ("true".equals(val)) {
                                return;
                            }
                            long now = System.currentTimeMillis();
                            if (now - lastBackPressMs < 2000L) {
                                finish();
                            } else {
                                lastBackPressMs = now;
                                webView.evaluateJavascript("window.siteLang || 'ar'", langVal -> {
                                    boolean isAr = langVal == null || langVal.contains("ar");
                                    Toast.makeText(
                                            MainActivity.this,
                                            isAr ? "اضغط رجوع مرة أخرى للخروج" : "Press back again to exit",
                                            Toast.LENGTH_SHORT
                                    ).show();
                                });
                            }
                        }
                );
            }
        });

        if (savedInstanceState != null) {
            webView.restoreState(savedInstanceState);
        } else {
            webView.loadUrl(START_URL);
        }
    }

    private void injectAndroidBridge(WebView view) {
        String js = "(function(){"
                + "if(window.__androidBridgeInstalled) return;"
                + "window.__androidBridgeInstalled = true;"
                + "const blobRegistry = new Map();"
                + "const origCreate = URL.createObjectURL.bind(URL);"
                + "URL.createObjectURL = function(obj){"
                + "  const u = origCreate(obj);"
                + "  try{ if(obj instanceof Blob) blobRegistry.set(u, obj); }catch(e){}"
                + "  return u;"
                + "};"
                + "const origRevoke = URL.revokeObjectURL.bind(URL);"
                + "URL.revokeObjectURL = function(u){"
                + "  setTimeout(function(){ blobRegistry.delete(u); origRevoke(u); }, 15000);"
                + "};"
                + "function sendBlobToAndroid(blob, filename, fallbackMime){"
                + "  const reader = new FileReader();"
                + "  reader.onloadend = function(){"
                + "    const res = String(reader.result || '');"
                + "    const idx = res.indexOf(',');"
                + "    const b64 = idx >= 0 ? res.slice(idx + 1) : res;"
                + "    const mime = (blob && blob.type) || fallbackMime || 'application/octet-stream';"
                + "    window.AndroidBridge.saveBase64File(b64, filename || 'export.pdf', mime);"
                + "  };"
                + "  reader.readAsDataURL(blob);"
                + "}"
                + "function handleAnchorDownload(a){"
                + "  if(!a) return false;"
                + "  const href = a.getAttribute('href') || a.href || '';"
                + "  const dl = a.getAttribute('download') || a.download || '';"
                + "  if(!dl && !href.startsWith('blob:')) return false;"
                + "  if(href.startsWith('data:')){"
                + "    const comma = href.indexOf(',');"
                + "    const header = comma >= 0 ? href.slice(5, comma) : '';"
                + "    const mime = (header.split(';')[0] || 'application/octet-stream').trim();"
                + "    const b64 = comma >= 0 ? href.slice(comma + 1) : '';"
                + "    window.AndroidBridge.saveBase64File(b64, dl || 'download.png', mime);"
                + "    return true;"
                + "  }"
                + "  if(href.startsWith('blob:')){"
                + "    const cached = blobRegistry.get(href);"
                + "    if(cached){ sendBlobToAndroid(cached, dl || 'document.pdf', cached.type); return true; }"
                + "    fetch(href).then(r => r.blob()).then(b => sendBlobToAndroid(b, dl || 'document.pdf', b.type)).catch(function(){});"
                + "    return true;"
                + "  }"
                + "  return false;"
                + "}"
                + "const origAnchorClick = HTMLAnchorElement.prototype.click;"
                + "HTMLAnchorElement.prototype.click = function(){"
                + "  if(handleAnchorDownload(this)) return;"
                + "  return origAnchorClick.apply(this, arguments);"
                + "};"
                + "document.addEventListener('click', function(ev){"
                + "  const a = ev.target && ev.target.closest ? ev.target.closest('a[download]') : null;"
                + "  if(a && handleAnchorDownload(a)){ ev.preventDefault(); ev.stopPropagation(); }"
                + "}, true);"
                + "window.print = function(){"
                + "  const isCover = document.body.classList.contains('printing-cover');"
                + "  const job = isCover ? 'Cover-Letter-CV-Studio' : 'Resume-CV-PDF-Studio';"
                + "  window.AndroidBridge.printPage(job);"
                + "};"
                + "document.body.classList.add('is-android-app');"
                + "function syncTheme(){"
                + "  window.AndroidBridge.syncSystemBars(document.body.classList.contains('dark-ui'));"
                + "}"
                + "syncTheme();"
                + "new MutationObserver(syncTheme).observe(document.body, { attributes: true, attributeFilter: ['class'] });"
                + "window.__androidHandleBack = function(){"
                + "  const tplM = document.getElementById('tplModal');"
                + "  if(tplM && tplM.style.display === 'flex'){ if(window.closeTplModal) window.closeTplModal(); else tplM.style.display='none'; return true; }"
                + "  const aiM = document.getElementById('aiOv');"
                + "  if(aiM && aiM.style.display === 'flex'){ if(window.cAI) window.cAI(); else aiM.style.display='none'; return true; }"
                + "  const panel = document.querySelector('.studio-panel.mob-open');"
                + "  if(panel && typeof window.toggleMobileControls === 'function'){ window.toggleMobileControls(false); return true; }"
                + "  const activeSub = document.querySelector('#view-cv.active, #view-pdf.active');"
                + "  if(activeSub && typeof window.switchView === 'function'){ window.switchView('landing'); return true; }"
                + "  return false;"
                + "};"
                + "})();";
        view.evaluateJavascript(js, null);
    }

    private void applySystemBarTheme(boolean isDark) {
        currentDarkMode = isDark;
        int bgColor = Color.parseColor(isDark ? "#090D16" : "#F8FAFC");
        rootLayout.setBackgroundColor(bgColor);
        getWindow().setStatusBarColor(bgColor);
        getWindow().setNavigationBarColor(bgColor);

        WindowInsetsControllerCompat controller =
                WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        if (controller != null) {
            controller.setAppearanceLightStatusBars(!isDark);
            controller.setAppearanceLightNavigationBars(!isDark);
        }
    }

    private void triggerNativePrint(String jobTitle) {
        PrintManager printManager = (PrintManager) getSystemService(Context.PRINT_SERVICE);
        if (printManager == null) {
            Toast.makeText(this, "Print service unavailable", Toast.LENGTH_SHORT).show();
            return;
        }
        String safeTitle = (jobTitle == null || jobTitle.trim().isEmpty())
                ? "CV-PDF-Studio"
                : jobTitle.replaceAll("[^a-zA-Z0-9._-]", "_");

        PrintDocumentAdapter adapter = webView.createPrintDocumentAdapter(safeTitle);
        PrintAttributes attrs = new PrintAttributes.Builder()
                .setMediaSize(PrintAttributes.MediaSize.ISO_A4)
                .setResolution(new PrintAttributes.Resolution("pdf", "PDF", 300, 300))
                .setMinMargins(PrintAttributes.Margins.NO_MARGINS)
                .setColorMode(PrintAttributes.COLOR_MODE_COLOR)
                .build();
        printManager.print(safeTitle, adapter, attrs);
    }

    private void saveFileToDownloadsAndNotify(String base64Data, String rawFilename, String rawMime) {
        try {
            byte[] bytes = Base64.decode(base64Data, Base64.DEFAULT);
            String filename = (rawFilename == null || rawFilename.trim().isEmpty())
                    ? "CV-PDF-Studio-" + System.currentTimeMillis() + ".pdf"
                    : rawFilename.replaceAll("[\\\\/:*?\"<>|]", "_");
            String mimeType = (rawMime == null || rawMime.trim().isEmpty())
                    ? guessMimeType(filename)
                    : rawMime;

            // 1. Save public copy to Downloads/CV-PDF-Studio/
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                ContentValues values = new ContentValues();
                values.put(MediaStore.Downloads.DISPLAY_NAME, filename);
                values.put(MediaStore.Downloads.MIME_TYPE, mimeType);
                values.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/CV-PDF-Studio");
                Uri uri = getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
                if (uri != null) {
                    try (OutputStream os = getContentResolver().openOutputStream(uri)) {
                        if (os != null) os.write(bytes);
                    }
                }
            } else {
                File dir = new File(
                        Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOWNLOADS),
                        "CV-PDF-Studio"
                );
                if (!dir.exists()) dir.mkdirs();
                File outFile = new File(dir, filename);
                try (FileOutputStream fos = new FileOutputStream(outFile)) {
                    fos.write(bytes);
                }
            }

            // 2. Write shareable copy in app cache for instant Open / Share via FileProvider
            File exportDir = new File(getCacheDir(), "exports");
            if (!exportDir.exists()) exportDir.mkdirs();
            File cachedFile = new File(exportDir, filename);
            try (FileOutputStream fos = new FileOutputStream(cachedFile)) {
                fos.write(bytes);
            }
            Uri shareUri = FileProvider.getUriForFile(
                    this,
                    getPackageName() + ".fileprovider",
                    cachedFile
            );

            runOnUiThread(() -> showSavedDialog(filename, mimeType, shareUri));
        } catch (Exception e) {
            runOnUiThread(() -> Toast.makeText(
                    this,
                    "Save failed: " + e.getMessage(),
                    Toast.LENGTH_LONG
            ).show());
        }
    }

    private void showSavedDialog(String filename, String mimeType, Uri shareUri) {
        webView.evaluateJavascript("window.siteLang || 'ar'", langVal -> {
            boolean isAr = langVal == null || langVal.contains("ar");
            String title = isAr ? "✅ تم حفظ الملف بنجاح" : "✅ File Saved Successfully";
            String msg = isAr
                    ? "تم الحفظ في مجلد التنزيلات (Downloads/CV-PDF-Studio):\n" + filename
                    : "Saved to Downloads/CV-PDF-Studio:\n" + filename;

            new AlertDialog.Builder(this)
                    .setTitle(title)
                    .setMessage(msg)
                    .setPositiveButton(isAr ? "فتح الملف" : "Open", (d, w) -> {
                        Intent viewIntent = new Intent(Intent.ACTION_VIEW);
                        viewIntent.setDataAndType(shareUri, mimeType);
                        viewIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                        try {
                            startActivity(Intent.createChooser(viewIntent, filename));
                        } catch (Exception ex) {
                            Toast.makeText(
                                    this,
                                    isAr ? "لا يوجد تطبيق مثبت لفتح هذا النوع من الملفات" : "No app available to open this file",
                                    Toast.LENGTH_SHORT
                            ).show();
                        }
                    })
                    .setNeutralButton(isAr ? "مشاركة" : "Share", (d, w) -> {
                        Intent shareIntent = new Intent(Intent.ACTION_SEND);
                        shareIntent.setType(mimeType);
                        shareIntent.putExtra(Intent.EXTRA_STREAM, shareUri);
                        shareIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                        startActivity(Intent.createChooser(shareIntent, isAr ? "مشاركة الملف" : "Share File"));
                    })
                    .setNegativeButton(isAr ? "إغلاق" : "Close", null)
                    .show();
        });
    }

    private String guessMimeType(String filename) {
        String lower = filename.toLowerCase();
        if (lower.endsWith(".pdf")) return "application/pdf";
        if (lower.endsWith(".png")) return "image/png";
        if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
        if (lower.endsWith(".json")) return "application/json";
        return "application/octet-stream";
    }

    @Override
    protected void onSaveInstanceState(@NonNull Bundle outState) {
        super.onSaveInstanceState(outState);
        webView.saveState(outState);
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.destroy();
        }
        super.onDestroy();
    }

    public class AndroidBridge {
        @JavascriptInterface
        public void printPage(String jobTitle) {
            runOnUiThread(() -> triggerNativePrint(jobTitle));
        }

        @JavascriptInterface
        public void saveBase64File(String base64Data, String filename, String mimeType) {
            new Thread(() -> saveFileToDownloadsAndNotify(base64Data, filename, mimeType)).start();
        }

        @JavascriptInterface
        public void syncSystemBars(boolean isDark) {
            if (isDark != currentDarkMode) {
                runOnUiThread(() -> applySystemBarTheme(isDark));
            }
        }
    }
}
