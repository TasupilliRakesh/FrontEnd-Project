export function getAuthData() {
  const loginData = localStorage.getItem("loginData");
  return loginData ? JSON.parse(loginData) : {};
}
