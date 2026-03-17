export function validateState(req, state) {
  return req.session.state && req.session.state === state;
}