/*
export default defineNuxtRouteMiddleware((to, from) => {
  const authCookie = useCookie("auth_token");

  if (!authCookie.value) {
    return navigateTo("/login");
  }
});
*/

export default defineNuxtRouteMiddleware(async (to, from) => {
  const user = useAuthUser();

  if (!user.value) {
    try {
      const data = await $fetch("/api/auth/me");
      user.value = data.user;
    } catch (err) {
      return navigateTo("/login");
    }
  }
});
