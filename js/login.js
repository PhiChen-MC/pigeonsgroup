/**
 * ========================================
 * 🕊️ 登录页逻辑（原型风格）
 * ========================================
 * 所有用户统一使用 用户名 + 密码登录
 * 登录成功/失败均弹窗提示
 */

// ---------- 获取元素 ----------
const userIdInput = document.getElementById('userId');
const userPwdInput = document.getElementById('userPassword');
const loginBtn = document.getElementById('loginBtn');
const errorMsg = document.getElementById('errorMsg');

// ---------- 如果已经登录，自动跳转 ----------
if (isLoggedIn()) {
  window.location.href = 'index.html';
}

// ---------- 点击登录 ----------
loginBtn.addEventListener('click', function() {
  const id = userIdInput.value.trim();
  const password = userPwdInput.value.trim();

  if (!id || !password) {
    errorMsg.textContent = '请填写用户名和密码！';
    errorMsg.style.display = 'block';
    return;
  }

  errorMsg.style.display = 'none';

  // 先尝试管理员登录
  const admin = JSON.parse(localStorage.getItem('pigeon_admin'));
  if (admin && id === admin.username && password === admin.password) {
    setLoginSession('admin', { username: admin.username });
    alert('✅ 管理员登录成功！');
    window.location.href = 'index.html';
    return;
  }

  // 再尝试普通用户登录
  const user = checkUserLogin(id, password);
  if (!user) {
    alert('❌ 登录失败！用户名或密码错误，请重新输入。');
    return;
  }

  setLoginSession('user', user);
  alert('✅ 登录成功！欢迎回来，' + user.name + '！');
  window.location.href = 'index.html';
});

// ---------- 按回车登录 ----------
document.addEventListener('keyup', function(e) {
  if (e.key === 'Enter') {
    loginBtn.click();
  }
});
