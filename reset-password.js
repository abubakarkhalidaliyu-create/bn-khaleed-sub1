
async function sendPasswordReset(email) {
  const { data, error } = await supabaseClient.auth.resetPasswordForEmail(
    email,
    {
      redirectTo: window.location.origin + "/reset-password.html"
    }
  );

  if (error) throw error;

  return data;
}

async function updatePassword(newPassword) {
  const { data, error } = await supabaseClient.auth.updateUser({
    password: newPassword
  });

  if (error) throw error;

  return data;
}
