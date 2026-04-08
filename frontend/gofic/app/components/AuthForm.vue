<script setup lang="ts">
const isRegister = ref(false);
const loading = ref(false);

const state = reactive({
  email: "",
  password: "",
  confirm_password: "",
});

const fields = computed(() => {
  const base = [
    {
      name: "email",
      type: "email",
      label: "Email",
      placeholder: "you@example.com",
    },
    {
      name: "password",
      type: "password",
      label: "Password",
      placeholder: "••••••••",
    },
  ];
  if (isRegister.value) {
    base.push({
      name: "confirm_password",
      type: "password",
      label: "Confirm Password",
      placeholder: "••••••••",
    });
  }
  return base;
});

async function onSubmit(event: any) {
  const payload = event.data;
  loading.value = true;
  const endpoint = isRegister.value ? "/api/auth/register" : "/api/auth/login";

  try {
    const response = await $fetch(endpoint, {
      method: "POST",
      body: payload,
    });

    useToast().add({
      title: isRegister.value ? "Account created!" : "Welcome back!",
      description: "Redirection you now...",
      color: "green",
    });

    await navigateTo("/home");
  } catch (err: any) {
    useToast().add({
      title: "Error",
      description: err.data?.message || "Something went wrong",
      color: "red",
    });
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="max-w-md w-full mx-auto">
    <UAuthForm
      v-model="state"
      :fields="fields"
      :loading="loading"
      :title="isRegister ? 'Create an account' : 'Welcome back'"
      :description="
        isRegister ? 'Enter your details.' : 'Enter your credentials.'
      "
      icon="i-heroicons-lock-closed"
      @submit="onSubmit"
    >
      <template #footer>
        <span class="text-sm text-gray-500">
          {{
            isRegister ? "Already have an account?" : "Don't have an account?"
          }}
          <UButton
            variant="link"
            :padded="false"
            @click="isRegister = !isRegister"
          >
            {{ isRegister ? "Login" : "Sign up" }}
          </UButton>
        </span>
      </template>
    </UAuthForm>
  </div>
</template>
