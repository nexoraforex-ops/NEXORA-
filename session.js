export function saveSession(req, tokenData) {
  req.session.user = {
    access_token: tokenData.access_token,
    created_at: Date.now()
  };
}

export function clearSession(req) {
  req.session.destroy();
}