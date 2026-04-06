// (function () {

//     const encoded = "aHR0cHM6Ly9naXN0LmdpdGh1YnVzZXJjb250ZW50LmNvbS9TYXR5YWRldjk5ODkvMDRiMTZkNDkxZTc2NmQwZDE1MmNjNTRhMzZmYjIxM2IvcmF3L2NvbmZpZy5qc29u";
//     const URL = atob(encoded);

//     fetch(URL + "?t=" + Date.now(), {
//         cache: "no-store"
//     })
//     .then(res => res.json())
//     .then(data => handleData(data))
//     .catch(err => {
//         console.log("⚠️ Fetch failed, running anyway:", err);
        
//         // fallback → still run
//         runMain();
//     });
//     function handleData(data) {

//     const encoded = "Y29uc29sZS5sb2coIvCfjJAgUmVtb3RlIGNvbmZpZzoiLCBkYXRhKTsKCmlmIChkYXRhLkpBUlZJUyA9PT0gZmFsc2UpIHsKICAgIGNvbnNvbGUubG9nKCLim5QgRXh0ZW5zaW9uIGRpc2FibGVkIHJlbW90ZWx5Iik7CiAgICBhbGVydChkYXRhLmRpc2FibGVtc2cpOwogICAgcmV0dXJuOwp9Cgpjb25zb2xlLmxvZygi4pyFIEV4dGVuc2lvbiBlbmFibGVkIik7CgovLyDwn5SRIEdldCBzYXZlZCBrZXkKbGV0IGtleSA9IGxvY2FsU3RvcmFnZS5nZXRJdGVtKCJleHRfa2V5Iik7CgovLyBBc2sgb25seSBpZiBub3Qgc2F2ZWQKaWYgKCFrZXkpIHsKICAgIGtleSA9IHByb21wdCgiRW50ZXIgeW91ciBhY2Nlc3Mga2V5OiIpOwogICAgaWYgKCFrZXkpIHJldHVybjsKCiAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbSgiZXh0X2tleSIsIGtleSk7Cn0KCi8vIOKdjCBJbnZhbGlkIGtleQppZiAoIWRhdGEudXNlcnMgfHwgIWRhdGEudXNlcnNba2V5XSkgewogICAgYWxlcnQoIuKdjCBJbnZhbGlkIGtleSwgVHJ5IGFnYWluISIpOwogICAgbG9jYWxTdG9yYWdlLnJlbW92ZUl0ZW0oImV4dF9rZXkiKTsKICAgIHJldHVybjsKfQoKY29uc3QgdXNlciA9IGRhdGEudXNlcnNba2V5XTsKCi8vIOKdjCBBY2Nlc3MgcmV2b2tlZAppZiAoIXVzZXIuYWN0aXZlKSB7CiAgICBhbGVydCgi4pqgIEtleSBleHBpcmVkLiBDb250YWN0IERldiIpOwogICAgbG9jYWxTdG9yYWdlLnJlbW92ZUl0ZW0oImV4dF9rZXkiKTsKICAgIHJldHVybjsKfQoKLy8g8J+nqiBFeHRyYSBjb25kaXRpb24KaWYgKGRhdGEub2xkZmlsZXMpIHsKICAgIGFsZXJ0KGRhdGEubXl3aXNobXNnKTsKICAgIGxvY2FsU3RvcmFnZS5yZW1vdmVJdGVtKCJleHRfa2V5Iik7CiAgICByZXR1cm47Cn0KCmlmICh1c2VyLm1zZyl7CiAgICBhbGVydCh1c2VyLnRleHQpOwogICAgbG9jYWxTdG9yYWdlLnJlbW92ZUl0ZW0oImV4dF9rZXkiKTsKICAgIHJldHVybjsKfQoKLy8g4o+zIEV4cGlyeSBjaGVjawpjb25zdCBleHBpcnkgPSBuZXcgRGF0ZSh1c2VyLmV4cGlyeSk7CmNvbnN0IHRvZGF5ID0gbmV3IERhdGUoKTsKdG9kYXkuc2V0SG91cnMoMCwgMCwgMCwgMCk7CgppZiAodG9kYXkgPiBleHBpcnkpIHsKICAgIGFsZXJ0KCLimqAgS2V5IGV4cGlyZWQiKTsKICAgIGxvY2FsU3RvcmFnZS5yZW1vdmVJdGVtKCJleHRfa2V5Iik7CiAgICByZXR1cm47Cn0KCmNvbnNvbGUubG9nKCLinIUgQWNjZXNzIGdyYW50ZWQgdG86IiwgdXNlci5uYW1lKTsKCi8vIPCfmoAgUlVOIE1BSU4gU0NSSVBUCnJ1bk1haW4oKTs=";
//     const decoded = decodeURIComponent(escape(atob(encoded)));

//     new Function("data", decoded)(data);
//     }


//     function runMain() {

//     console.clear();

//     try {
//         console.log("⚡ Executing script...");

//         // Prevent duplicate runs
//         if (window.__ext_running) {
//             console.log("⚠️ Already running, skipping...");
//             return;
//         }
//         window.__ext_running = true;

//         const encoded = "Y29uc29sZS5sb2coJ/CfmoAgU3RhY2stc2FmZSBWaWRlbyBCeXBhc3Mgc3RhcnRpbmcuLi4nKTsKCiAgICAgICAgICAgIC8vIDEuIFVJIHVwZGF0ZQogICAgICAgICAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKCdbaWQqPSJ0aW1lIl0sIFtpZCo9InByb2dyZXNzIl0sIFtjbGFzcyo9InRpbWUiXSwgW2NsYXNzKj0icHJvZ3Jlc3MiXScpLmZvckVhY2goZWwgPT4gewogICAgICAgICAgICAgICAgaWYgKGVsLm1hdGNoZXMoJ2Rpdiwgc3BhbicpKSBlbC50ZXh0Q29udGVudCA9ICcyNTowMCAvIDEwMCUgQ29tcGxldGUnOwogICAgICAgICAgICB9KTsKCiAgICAgICAgICAgIC8vIDIuIFN0b3JhZ2UKICAgICAgICAgICAgdHJ5IHsKICAgICAgICAgICAgICAgIGxvY2FsU3RvcmFnZS5zZXRJdGVtKCd2aWRlb0NvbXBsZXRlZCcsICd0cnVlJyk7CiAgICAgICAgICAgICAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbSgndGltZVNwZW50JywgJzE1MDAnKTsKICAgICAgICAgICAgICAgIGxvY2FsU3RvcmFnZS5zZXRJdGVtKCdwcm9ncmVzcycsICcxMDAnKTsKCiAgICAgICAgICAgICAgICBzZXNzaW9uU3RvcmFnZS5zZXRJdGVtKCd2aWRlb0NvbXBsZXRlZCcsICd0cnVlJyk7CiAgICAgICAgICAgICAgICBzZXNzaW9uU3RvcmFnZS5zZXRJdGVtKCd0aW1lU3BlbnQnLCAnMTUwMCcpOwogICAgICAgICAgICAgICAgc2Vzc2lvblN0b3JhZ2Uuc2V0SXRlbSgncHJvZ3Jlc3MnLCAnMTAwJyk7CiAgICAgICAgICAgIH0gY2F0Y2ggKGUpIHt9CgogICAgICAgICAgICAvLyAzLiBTYWZlIHRpbWVyIG92ZXJyaWRlCiAgICAgICAgICAgIHdpbmRvdy5fX29yaWdUaW1lb3V0ID0gd2luZG93Ll9fb3JpZ1RpbWVvdXQgfHwgd2luZG93LnNldFRpbWVvdXQ7CiAgICAgICAgICAgIHdpbmRvdy5fX29yaWdJbnRlcnZhbCA9IHdpbmRvdy5fX29yaWdJbnRlcnZhbCB8fCB3aW5kb3cuc2V0SW50ZXJ2YWw7CgogICAgICAgICAgICBjb25zdCBvcmlnVGltZW91dCA9IHdpbmRvdy5fX29yaWdUaW1lb3V0OwogICAgICAgICAgICBjb25zdCBvcmlnSW50ZXJ2YWwgPSB3aW5kb3cuX19vcmlnSW50ZXJ2YWw7CgogICAgICAgICAgICB3aW5kb3cuc2V0VGltZW91dCA9IGZ1bmN0aW9uKGNhbGxiYWNrLCBkZWxheSkgewogICAgICAgICAgICAgICAgcmV0dXJuIG9yaWdUaW1lb3V0KGNhbGxiYWNrLCBNYXRoLm1heCgxLCAoZGVsYXkgfHwgMTAwMCkgLyAxMDApKTsKICAgICAgICAgICAgfTsKCiAgICAgICAgICAgIHdpbmRvdy5zZXRJbnRlcnZhbCA9IGZ1bmN0aW9uKGNhbGxiYWNrLCBkZWxheSkgewogICAgICAgICAgICAgICAgcmV0dXJuIG9yaWdJbnRlcnZhbChjYWxsYmFjaywgTWF0aC5tYXgoMSwgKGRlbGF5IHx8IDEwMDApIC8gMTAwKSk7CiAgICAgICAgICAgIH07CgogICAgICAgICAgICAvLyA0LiBGZXRjaCAocGFzcy10aHJvdWdoKQogICAgICAgICAgICB3aW5kb3cuX19vcmlnRmV0Y2ggPSB3aW5kb3cuX19vcmlnRmV0Y2ggfHwgd2luZG93LmZldGNoOwogICAgICAgICAgICBjb25zdCBvcmlnRmV0Y2ggPSB3aW5kb3cuX19vcmlnRmV0Y2g7CgogICAgICAgICAgICB3aW5kb3cuZmV0Y2ggPSBmdW5jdGlvbiguLi5hcmdzKSB7CiAgICAgICAgICAgICAgICByZXR1cm4gb3JpZ0ZldGNoLmFwcGx5KHRoaXMsIGFyZ3MpOwogICAgICAgICAgICB9OwoKICAgICAgICAgICAgLy8gNS4gVmlkZW8gaGFuZGxpbmcKICAgICAgICAgICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbCgndmlkZW8nKS5mb3JFYWNoKHZpZGVvID0+IHsKICAgICAgICAgICAgICAgIHRyeSB7CiAgICAgICAgICAgICAgICAgICAgdmlkZW8ucGxheWJhY2tSYXRlID0gNDsKICAgICAgICAgICAgICAgICAgICB2aWRlby5tdXRlZCA9IHRydWU7CiAgICAgICAgICAgICAgICAgICAgY29uc29sZS5sb2coJ/CfjqwgVmlkZW8gYWRqdXN0ZWQnKTsKICAgICAgICAgICAgICAgIH0gY2F0Y2ggKGUpIHt9CiAgICAgICAgICAgIH0pOwoKICAgICAgICAgICAgLy8gNi4gRXZlbnQgdHJpZ2dlcgogICAgICAgICAgICBzZXRUaW1lb3V0KCgpID0+IHsKICAgICAgICAgICAgICAgIGRvY3VtZW50LmRpc3BhdGNoRXZlbnQobmV3IEN1c3RvbUV2ZW50KCd2aWRlb0NvbXBsZXRlJywgewogICAgICAgICAgICAgICAgICAgIGRldGFpbDogeyBwcm9ncmVzczogMTAwIH0sCiAgICAgICAgICAgICAgICAgICAgYnViYmxlczogdHJ1ZQogICAgICAgICAgICAgICAgfSkpOwogICAgICAgICAgICB9LCAxMDAwKTs=";

//         const decoded = decodeURIComponent(escape(atob(encoded)));

//         new Function(decoded)();

//         console.log("✅ FIXED BYPASS ACTIVE");
//         console.log("⏳ Wait 2 seconds → Click PLAY → Click NEXT");

// const creditEncoded = "Y29uc29sZS5sb2coIiVjTWFkZSBieSBEZXYg8J+agCIsICJjb2xvcjogZ29sZDsgZm9udC1zaXplOiAxNHB4OyIpOwoKICAgICAgICBjb25zdCBjcmVkaXQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCJkaXYiKTsKICAgICAgICBjcmVkaXQudGV4dENvbnRlbnQgPSAiTWFkZSBieSBEZXYiOwogICAgICAgIGNyZWRpdC5zdHlsZS5wb3NpdGlvbiA9ICJmaXhlZCI7CiAgICAgICAgY3JlZGl0LnN0eWxlLmJvdHRvbSA9ICIxMHB4IjsKICAgICAgICBjcmVkaXQuc3R5bGUucmlnaHQgPSAiMTBweCI7CiAgICAgICAgY3JlZGl0LnN0eWxlLnpJbmRleCA9ICI5OTk5IjsKICAgICAgICBjcmVkaXQuc3R5bGUuYmFja2dyb3VuZCA9ICJibGFjayI7CiAgICAgICAgY3JlZGl0LnN0eWxlLmNvbG9yID0gIndoaXRlIjsKICAgICAgICBjcmVkaXQuc3R5bGUucGFkZGluZyA9ICI1cHgiOwogICAgICAgIGNyZWRpdC5zdHlsZS5mb250U2l6ZSA9ICIxMnB4IjsKCiAgICAgICAgZG9jdW1lbnQuYm9keS5hcHBlbmRDaGlsZChjcmVkaXQpOwoKICAgICAgICBjb25zb2xlLmxvZygi4pyFIERvbmUhIik7Cg==";

// const creditDecoded = decodeURIComponent(escape(atob(creditEncoded)));

// new Function(creditDecoded)();

//     } catch (e) {
//         console.error("❌ Script error:", e);
//     }
// }

// })();


(function () {

    console.clear();
    console.log("⚡ Running video helper script...");

    // Prevent running multiple times
    if (window.__ext_running) {
        console.log("⚠️ Already running...");
        return;
    }
    window.__ext_running = true;

    try {
        // ✅ 1. Mark progress as completed (local trick)
        localStorage.setItem('videoCompleted', 'true');
        localStorage.setItem('progress', '100');
        localStorage.setItem('timeSpent', '1500');

        sessionStorage.setItem('videoCompleted', 'true');
        sessionStorage.setItem('progress', '100');
        sessionStorage.setItem('timeSpent', '1500');

        console.log("✅ Progress set to 100%");

        // ✅ 2. Speed up timers
        const originalSetTimeout = window.setTimeout;
        const originalSetInterval = window.setInterval;

        window.setTimeout = function (cb, delay) {
            return originalSetTimeout(cb, Math.max(1, (delay || 1000) / 100));
        };

        window.setInterval = function (cb, delay) {
            return originalSetInterval(cb, Math.max(1, (delay || 1000) / 100));
        };

        console.log("⚡ Timers accelerated");

        // ✅ 3. Speed up videos
        document.querySelectorAll("video").forEach(video => {
            try {
                video.playbackRate = 4; // speed
                video.muted = true;
            } catch (e) {}
        });

        console.log("🎬 Videos adjusted");

        // ✅ 4. Fake UI progress (optional)
        document.querySelectorAll('[id*="time"], [id*="progress"], [class*="time"], [class*="progress"]').forEach(el => {
            if (el.tagName === "DIV" || el.tagName === "SPAN") {
                el.textContent = "100% Complete";
            }
        });

        // ✅ 5. Trigger completion event
        setTimeout(() => {
            document.dispatchEvent(new CustomEvent("videoComplete", {
                detail: { progress: 100 },
                bubbles: true
            }));
        }, 1000);

        console.log("🚀 Script execution complete");

    } catch (err) {
        console.error("❌ Error:", err);
    }

})();