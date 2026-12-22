package com.adjisilus.blockstar;

import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebView;
import android.webkit.WebViewClient;

public class MainActivity extends Activity {
    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        WebView web = new WebView(this);
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(true);
        web.setWebViewClient(new WebViewClient() {
            @Override public void onPageFinished(WebView view, String url) {
                view.evaluateJavascript("for(const f of ['extra.js','carre.js','animaux.js']){const s=document.createElement('script');s.src=f;s.async=false;document.body.appendChild(s)}", null);
            }
        });
        web.loadUrl("file:///android_asset/index.html");
        setContentView(web);
    }
}
