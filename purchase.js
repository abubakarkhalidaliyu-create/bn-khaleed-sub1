
async function callPurchaseBackend(requestData = {}) {
  const { data: sessionData, error: sessionError } =
    await supabaseClient.auth.getSession();

  if (sessionError) throw sessionError;

  if (!sessionData.session) {
    throw new Error("Please log in first.");
  }

  const { data, error } =
    await supabaseClient.functions.invoke("quick-action", {
      body: requestData
    });

  if (error) {
    let message = error.message;

    if (error.context instanceof Response) {
      try {
        const details = await error.context.clone().json();
        message = details.message || message;
      } catch {
        message = error.message;
      }
    }

    throw new Error(message);
  }

  return data;
}
