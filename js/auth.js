/* ============================================================
 * 登录模块：手机号验证码（OTP），会话由云服务维护
 * ============================================================ */
(function () {
  'use strict';

  const $ = function (id) { return document.getElementById(id); };
  let cloud = null;
  let pendingOtp = null;   // { phone, verificationId, isExistingUser }
  let currentSession = null;
  let onLoginChange = null; // 由 app.js 注入，登录/退出时刷新界面

  function ready() {
    if (cloud) return true;
    if (window.K12_CLOUD) { cloud = window.K12_CLOUD; return true; }
    return false;
  }

  function showError(msg, el) {
    const box = el || $('loginError');
    if (!box) return;
    box.textContent = msg || '';
    box.style.display = msg ? 'block' : 'none';
  }

  function showStep(step) {
    $('loginFormStep1').style.display = step === 1 ? 'flex' : 'none';
    $('loginFormStep2').style.display = step === 2 ? 'flex' : 'none';
    showError('');
  }

  function openLogin() {
    if (!ready()) { alert('登录服务加载中，请稍后重试'); return; }
    $('loginOverlay').style.display = 'flex';
    showStep(1);
    const phone = $('loginPhone').value || '';
    $('phoneError').style.display = 'none';
    setTimeout(function () { $('loginPhone').focus(); }, 50);
  }
  function closeLogin() { $('loginOverlay').style.display = 'none'; }

  // ---------- 第一步：发送验证码 ----------
  async function sendCode() {
    const phone = ($('loginPhone').value || '').trim();
    if (!/^1\d{10}$/.test(phone)) {
      $('phoneError').textContent = '请输入正确的 11 位手机号';
      $('phoneError').style.display = 'block';
      return;
    }
    $('phoneError').style.display = 'none';
    showError('');
    const btn = $('btnSendCode');
    btn.disabled = true; btn.textContent = '发送中…';
    try {
      const sent = await cloud.auth.sendOtp({ phone: phone });
      if (sent.error) {
        showError(sent.error.message || '验证码发送失败，请重试');
        return;
      }
      pendingOtp = { phone: phone, verificationId: sent.data.verificationId, isExistingUser: sent.data.isExistingUser };
      $('loginPhoneMask').textContent = phone.slice(0, 3) + '****' + phone.slice(7);
      showStep(2);
      startCountdown();
    } catch (e) {
      showError('网络异常，请检查网络后重试');
    } finally {
      btn.disabled = false; btn.textContent = '获取验证码';
    }
  }

  let countdownTimer = null;
  function startCountdown() {
    let sec = 60;
    const btn = $('btnResend');
    btn.disabled = true;
    clearInterval(countdownTimer);
    countdownTimer = setInterval(function () {
      sec--;
      if (sec <= 0) {
        clearInterval(countdownTimer);
        btn.disabled = false; btn.textContent = '重新发送验证码';
      } else {
        btn.textContent = sec + ' 秒后重发';
      }
    }, 1000);
  }

  // ---------- 第二步：提交验证码 ----------
  async function verifyCode() {
    const code = ($('loginCode').value || '').trim();
    const pending = pendingOtp;
    if (!pending) { showError('请先获取验证码'); return; }
    if (!/^\d{6}$/.test(code)) { showError('请输入 6 位数字验证码'); return; }
    const btn = $('btnVerifyCode');
    btn.disabled = true; btn.textContent = '登录中…';
    showError('');
    try {
      const result = await cloud.auth.verifyOtp({
        phone: pending.phone,
        verificationId: pending.verificationId,
        isExistingUser: pending.isExistingUser,
        token: code
      });
      if (result.error) {
        showError(result.error.message || '验证码错误或已过期');
        return;
      }
      currentSession = result.data;
      pendingOtp = null;
      clearInterval(countdownTimer);
      closeLogin();
      if (onLoginChange) onLoginChange(currentSession);
    } catch (e) {
      showError('网络异常，请检查网络后重试');
    } finally {
      btn.disabled = false; btn.textContent = '登录 / 注册';
    }
  }

  async function resend() {
    if (!pendingOtp) { showStep(1); return; }
    const btn = $('btnResend');
    btn.disabled = true; btn.textContent = '发送中…';
    try {
      const sent = await cloud.auth.sendOtp({ phone: pendingOtp.phone });
      if (sent.error) { showError(sent.error.message || '发送失败'); return; }
      pendingOtp.verificationId = sent.data.verificationId;
      pendingOtp.isExistingUser = sent.data.isExistingUser;
      showError('');
      $('loginCode').value = '';
      startCountdown();
    } catch (e) {
      showError('网络异常，请重试');
    } finally {
      if (btn.textContent === '发送中…') btn.textContent = '重新发送验证码';
    }
  }

  // ---------- 会话 ----------
  async function restore() {
    if (!ready()) return null;
    try {
      const res = await cloud.auth.getSession();
      if (!res.error && res.data) {
        currentSession = res.data;
        if (onLoginChange) onLoginChange(currentSession);
      }
    } catch (e) { /* 网络异常时保持未登录，不影响离线使用 */ }
    return currentSession;
  }

  async function signOut() {
    if (cloud) {
      try { await cloud.auth.signOut(); } catch (e) { /* ignore */ }
    }
    currentSession = null;
    if (onLoginChange) onLoginChange(null);
  }

  function getUser() {
    return currentSession && currentSession.user ? currentSession.user : null;
  }

  // 绑定事件
  $('btnSendCode').addEventListener('click', sendCode);
  $('btnVerifyCode').addEventListener('click', verifyCode);
  $('btnResend').addEventListener('click', resend);
  $('btnBackPhone').addEventListener('click', function () { pendingOtp = null; showStep(1); });
  $('btnCloseLogin').addEventListener('click', closeLogin);
  $('loginOverlay').addEventListener('click', function (e) { if (e.target === this) closeLogin(); });
  $('loginPhone').addEventListener('input', function () { $('phoneError').style.display = 'none'; });
  $('loginCode').addEventListener('keydown', function (e) { if (e.key === 'Enter') verifyCode(); });
  $('loginPhone').addEventListener('keydown', function (e) { if (e.key === 'Enter') sendCode(); });

  window.K12_AUTH = {
    openLogin: openLogin,
    restore: restore,
    signOut: signOut,
    getUser: getUser,
    setOnChange: function (fn) { onLoginChange = fn; },
    isLoggedIn: function () { return !!getUser(); }
  };
})();
