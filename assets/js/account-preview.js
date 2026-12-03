// This preview only displays an example order. Real accounts need server-side authentication.
(() => {
  const key = "diem-anh-demo-account";
  const login = document.querySelector("#tai-khoan");
  const orders = document.querySelector("#don-hang");
  let signedIn = false;

  function render() {
    document.querySelectorAll("[data-account-link]").forEach(link => {
      const signedLabel = link.dataset.signedLabel || "Đơn hàng";
      const label = signedIn ? signedLabel : link.dataset.signedLabel ? "Đăng nhập để xem đơn hàng" : "Đăng nhập";
      link.href = signedIn || link.dataset.signedLabel ? "account.html#don-hang" : "account.html";
      link.setAttribute("aria-label", label);

      const layers = link.querySelectorAll(".rts__btn__txt-one, .rts__btn__txt-two");
      if (layers.length) layers.forEach(layer => { layer.firstChild.nodeValue = label; });
      else if (link.classList.contains("account-icon")) link.title = label;
      else link.textContent = label;
    });

    if (login) {
      login.hidden = signedIn;
      orders.hidden = !signedIn;
    }
  }

  function refresh() {
    try { signedIn = sessionStorage.getItem(key) === "yes"; }
    catch { /* The current page still works when browser storage is disabled. */ }
    render();
  }

  function setSession(value) {
    signedIn = value;
    try {
      if (value) sessionStorage.setItem(key, "yes");
      else sessionStorage.removeItem(key);
    } catch { /* Keep the demo state in memory. */ }

    render();
    history.replaceState(null, "", value ? "#don-hang" : "#tai-khoan");
    document.querySelector(value ? "#orders-title" : "#login-title").focus();
  }

  if (login) {
    const form = document.querySelector("#account-login");
    const error = document.querySelector("#login-error");
    form.addEventListener("submit", event => {
      event.preventDefault();
      const email = document.querySelector("#account-email").value.trim().toLowerCase();
      const password = document.querySelector("#account-password").value;
      if (email === "khach@example.com" && password === "DiemAnhDemo123") {
        form.reset();
        error.hidden = true;
        setSession(true);
      } else {
        error.hidden = false;
      }
    });

    document.querySelector("#use-demo-account").addEventListener("click", () => {
      form.reset();
      error.hidden = true;
      setSession(true);
    });
    document.querySelector("#account-logout").addEventListener("click", () => setSession(false));
  }

  refresh();
  window.addEventListener("pageshow", refresh);
})();

