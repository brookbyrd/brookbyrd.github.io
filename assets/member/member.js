import {UserManager, WebStorageStateStore} from "./oidc.js";

const authority = "https://cognito-idp.us-east-2.amazonaws.com/us-east-2_VZhiEN8Hs";
const clientId = "4j73ekvkravd637v65sg9drl21";
const home = "https://brookbyrd.github.io/";
const manager = new UserManager({
  authority, client_id: clientId, redirect_uri: home,
  response_type: "code", scope: "openid email", automaticSilentRenew: false,
  userStore: new WebStorageStateStore({store: localStorage}),
  stateStore: new WebStorageStateStore({store: sessionStorage})
});
const sessionKey = "oidc.user:" + authority + ":" + clientId;
let loginError = "";
async function initialize() {
  const url = new URL(location.href);
  if (url.pathname === "/" && url.searchParams.has("state") &&
      (url.searchParams.has("code") || url.searchParams.has("error"))) {
    history.replaceState(null, "", url.pathname);
    try {
      const user = await manager.signinRedirectCallback(url.href);
      const next = new URL(user.state?.returnTo || "/", location.origin);
      if (next.origin === location.origin && next.pathname !== "/") location.replace(next.href);
    } catch {
      loginError = "Sign-in could not finish. Please try again.";
    }
  }
  const user = await manager.getUser();
  return user && !user.expired && user.profile.sub ? user : null;
}
export const member = initialize();
window.addEventListener("storage", e => {
  if (e.key === sessionKey || e.key === null) location.reload();
});
window.addEventListener("pageshow", e => { if (e.persisted) location.reload(); });
manager.events.addAccessTokenExpired(async () => { await manager.removeUser(); location.reload(); });
export function signIn() {
  return manager.signinRedirect({prompt: "login", state: {returnTo: location.href}});
}
async function signOut() {
  await manager.removeUser();
  const url = new URL("https://us-east-2vzhien8hs.auth.us-east-2.amazoncognito.com/logout");
  url.searchParams.set("client_id", clientId);
  url.searchParams.set("logout_uri", home);
  location.replace(url.href);
}
export async function installHeader(header) {
  if (!header || header.querySelector("[data-member]")) return;
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.member = "";
  button.className = "md-header__button";
  button.style.cssText = "white-space:nowrap;font-size:.65rem;cursor:pointer";
  header.append(button);
  try {
    const user = await member;
    button.textContent = user ? "Sign out" : "Sign in";
    if (user) button.title = "Signed in as " + (user.profile.email || user.profile["cognito:username"] || "member");
    if (loginError) window.alert(loginError);
    button.onclick = async () => {
      try { await (user ? signOut() : signIn()); }
      catch { window.alert("Could not contact the sign-in service. Please try again."); }
    };
  } catch { button.textContent = "Login unavailable"; button.disabled = true; }
}
