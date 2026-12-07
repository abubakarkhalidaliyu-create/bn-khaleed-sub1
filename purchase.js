
async function callPurchaseBackend(requestData = {}) {
  const { data: sessionData, error: sessionError } =
    await supabaseClient.auth.getSession();

  if (sessionError) {
    throw sessionError;
  }

  const session = sessionData.session;

  if (!session) {
    throw new Error("Please log in first.");
  }

  const { data, error } =
    await supabaseClient.functions.invoke("quick-action", {
      body: requestData
    });

  if (error) {
    throw error;
  }

  return data;
}
