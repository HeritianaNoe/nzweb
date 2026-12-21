document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Menu Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  // 2. Code Examples Data
  const codeExamples = {
    hello: {
      filename: "main.nz",
      raw: `write("Hello from NZ Language!");

int x = 10;
int y = 32;
int sum = x + y;

write("sum = {sum}");

if (sum > 40) {
    write("sum is big");
} else {
    write("sum is small");
}

string a = "double quotes";
string b = 'single quotes';

write(a);
write(b);`,
      highlighted: `<span class="fn">write</span>(<span class="str">"Hello from NZ Language!"</span>);

<span class="type">int</span> x = <span class="num">10</span>;
<span class="type">int</span> y = <span class="num">32</span>;
<span class="type">int</span> sum = x + y;

<span class="fn">write</span>(<span class="str">"sum = {sum}"</span>);

<span class="kw">if</span> (sum &gt; <span class="num">40</span>) {
    <span class="fn">write</span>(<span class="str">"sum is big"</span>);
} <span class="kw">else</span> {
    <span class="fn">write</span>(<span class="str">"sum is small"</span>);
}

<span class="type">string</span> a = <span class="str">"double quotes"</span>;
<span class="type">string</span> b = <span class="str">'single quotes'</span>;

<span class="fn">write</span>(a);
<span class="fn">write</span>(b);`
    },

    oop: {
      filename: "main.nz",
      raw: `interface Shape {
    double area();
    string name();
}

class Rect implements Shape {
    double w;
    double h;

    Rect(double w, double h) {
        this.w = w;
        this.h = h;
    }

    double area() { return this.w * this.h; }
    string name() { return "Rect"; }
}

class Square implements Shape {
    double side;

    Square(double side) {
        this.side = side;
    }

    double area() { return this.side * this.side; }
    string name() { return "Square"; }
}

Shape r = Rect(3.0, 4.0);
Shape s = Square(5.0);

write(r.name());
write(r.area());
write(s.name());
write(s.area());`,
      highlighted: `<span class="kw">interface</span> <span class="type">Shape</span> {
    <span class="type">double</span> <span class="fn">area</span>();
    <span class="type">string</span> <span class="fn">name</span>();
}

<span class="kw">class</span> <span class="type">Rect</span> <span class="kw">implements</span> <span class="type">Shape</span> {
    <span class="type">double</span> w;
    <span class="type">double</span> h;

    <span class="fn">Rect</span>(<span class="type">double</span> w, <span class="type">double</span> h) {
        <span class="kw">this</span>.w = w;
        <span class="kw">this</span>.h = h;
    }

    <span class="type">double</span> <span class="fn">area</span>() { <span class="kw">return</span> <span class="kw">this</span>.w * <span class="kw">this</span>.h; }
    <span class="type">string</span> <span class="fn">name</span>() { <span class="kw">return</span> <span class="str">"Rect"</span>; }
}

<span class="kw">class</span> <span class="type">Square</span> <span class="kw">implements</span> <span class="type">Shape</span> {
    <span class="type">double</span> side;

    <span class="fn">Square</span>(<span class="type">double</span> side) {
        <span class="kw">this</span>.side = side;
    }

    <span class="type">double</span> <span class="fn">area</span>() { <span class="kw">return</span> <span class="kw">this</span>.side * <span class="kw">this</span>.side; }
    <span class="type">string</span> <span class="fn">name</span>() { <span class="kw">return</span> <span class="str">"Square"</span>; }
}

<span class="type">Shape</span> r = <span class="fn">Rect</span>(<span class="num">3.0</span>, <span class="num">4.0</span>);
<span class="type">Shape</span> s = <span class="fn">Square</span>(<span class="num">5.0</span>);

<span class="fn">write</span>(r.<span class="fn">name</span>());
<span class="fn">write</span>(r.<span class="fn">area</span>());
<span class="fn">write</span>(s.<span class="fn">name</span>());
<span class="fn">write</span>(s.<span class="fn">area</span>());`
    },

    http: {
      filename: "main.nz",
      raw: `import nz.net;

HttpClient client = HttpClient("127.0.0.1", 8080);
client.setTimeout(3000);
client.setHeader("Accept", "application/json");

HttpResponse res = client.get("/");
if (res.status == 0) {
    write("Request failed: " + client.lastError);
    write("Start a server on 127.0.0.1:8080 (e.g. nz.io HttpServer) and retry.");
    return;
}

write("Status: " + toString(res.status) + " " + res.reasonPhrase);
write("Content-Type: " + res.header("Content-Type", "(none)"));
write(res.body);

HttpResponse created = client.post("/items", "{\\"name\\":\\"nz\\"}");
write("POST -> " + toString(created.status));

HttpResponse other = HttpClient.fetch("http://127.0.0.1:8080/health");
write("fetch -> " + toString(other.status));`,
      highlighted: `<span class="kw">import</span> nz.net;

<span class="type">HttpClient</span> client = <span class="fn">HttpClient</span>(<span class="str">"127.0.0.1"</span>, <span class="num">8080</span>);
client.<span class="fn">setTimeout</span>(<span class="num">3000</span>);
client.<span class="fn">setHeader</span>(<span class="str">"Accept"</span>, <span class="str">"application/json"</span>);

<span class="type">HttpResponse</span> res = client.<span class="fn">get</span>(<span class="str">"/"</span>);
<span class="kw">if</span> (res.status == <span class="num">0</span>) {
    <span class="fn">write</span>(<span class="str">"Request failed: "</span> + client.lastError);
    <span class="fn">write</span>(<span class="str">"Start a server on 127.0.0.1:8080 (e.g. nz.io HttpServer) and retry."</span>);
    <span class="kw">return</span>;
}

<span class="fn">write</span>(<span class="str">"Status: "</span> + <span class="fn">toString</span>(res.status) + <span class="str">" "</span> + res.reasonPhrase);
<span class="fn">write</span>(<span class="str">"Content-Type: "</span> + res.<span class="fn">header</span>(<span class="str">"Content-Type"</span>, <span class="str">"(none)"</span>));
<span class="fn">write</span>(res.body);

<span class="type">HttpResponse</span> created = client.<span class="fn">post</span>(<span class="str">"/items"</span>, <span class="str">"{\\"name\\":\\"nz\\"}"</span>);
<span class="fn">write</span>(<span class="str">"POST -&gt; "</span> + <span class="fn">toString</span>(created.status));

<span class="type">HttpResponse</span> other = <span class="type">HttpClient</span>.<span class="fn">fetch</span>(<span class="str">"http://127.0.0.1:8080/health"</span>);
<span class="fn">write</span>(<span class="str">"fetch -&gt; "</span> + <span class="fn">toString</span>(other.status));`
    }
  };

  let currentTab = "hello";
  const codeDisplay = document.getElementById("codeDisplay");
  const codeFilename = document.getElementById("codeFilename");
  const tabButtons = document.querySelectorAll(".tab-btn");
  const copyCodeBtn = document.getElementById("copyCodeBtn");
  const copyBtnText = document.getElementById("copyBtnText");

  function renderCode(tabKey) {
    currentTab = tabKey;
    const example = codeExamples[tabKey];
    if (!example || !codeDisplay || !codeFilename) return;
    codeFilename.textContent = example.filename;
    codeDisplay.innerHTML = example.highlighted;
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderCode(btn.dataset.tab);
    });
  });

  // Initial render
  renderCode("hello");

  // 3. Copy Code Functionality
  if (copyCodeBtn) {
    copyCodeBtn.addEventListener("click", async () => {
      const rawCode = codeExamples[currentTab].raw;
      try {
        await navigator.clipboard.writeText(rawCode);
        copyCodeBtn.classList.add("copied");
        if (copyBtnText) copyBtnText.textContent = "Copied!";
        setTimeout(() => {
          copyCodeBtn.classList.remove("copied");
          if (copyBtnText) copyBtnText.textContent = "Copy Code";
        }, 2000);
      } catch (err) {
        showToast("Failed to copy code.");
      }
    });
  }

  // 4. OS Auto-Detection for Download
  function detectOS() {
    const ua = navigator.userAgent.toLowerCase();
    const platform = (navigator.platform || "").toLowerCase();

    if (ua.includes("win") || platform.includes("win")) {
      return {
        key: "windows",
        name: "Windows (64-bit)",
        file: "nz-windows-x64.zip",
        size: "115.3 MB"
      };
    }
    if (ua.includes("mac") || platform.includes("mac")) {
      return {
        key: "macos",
        name: "macOS (Apple Silicon / Intel)",
        file: "nzc-macos-universal.zip",
        size: "25.2 MB"
      };
    }
    return {
      key: "linux",
      name: "Linux (x86_64)",
      file: "nzc-linux-x64.zip",
      size: "13.8 MB"
    };
  }

  const detected = detectOS();
  const detectedTitle = document.getElementById("detectedTitle");
  const detectedDetails = document.getElementById("detectedDetails");
  const detectedDownloadBtn = document.getElementById("detectedDownloadBtn");

  if (detectedTitle) {
    detectedTitle.textContent = `NZ version 0.1.3.936 for ${detected.name}`;
  }
  if (detectedDetails) {
    detectedDetails.textContent = `File: ${detected.file} (${detected.size})`;
  }

  // Highlight matching OS card & sync recommended download href
  const matchingCard = document.querySelector(`.download-card[data-os="${detected.key}"]`);
  if (matchingCard) {
    matchingCard.classList.add("highlighted");
    const matchingLink = matchingCard.querySelector("a.download-trigger");
    if (detectedDownloadBtn && matchingLink && matchingLink.href) {
      detectedDownloadBtn.href = matchingLink.href;
    }
  }

  if (detectedDownloadBtn) {
    detectedDownloadBtn.textContent = `Download ${detected.file}`;
    detectedDownloadBtn.dataset.file = detected.file;
  }

  // 5. Real Download + Toast Notification
  const toast = document.getElementById("toast");
  let toastTimeout;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove("show");
    }, 3500);
  }

  document.querySelectorAll(".download-trigger, #detectedDownloadBtn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const fileName = btn.dataset.file || "nzc-installer";
      btn.setAttribute("download", fileName);
      btn.setAttribute("rel", "noopener noreferrer");
      showToast(`Starting download: ${fileName} ...`);
    });
  });
});