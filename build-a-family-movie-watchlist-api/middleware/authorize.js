export function authorizeModification(req, res, next) {
  const { role, id } = req.user || {};

  const isParent = role === "parent";
  const isOwnList =
    role === "child" &&
    req.params?.userId !== undefined &&
    String(req.params.userId) === String(id);

  if (isParent || isOwnList) {
    return next();
  }

  return res.status(403).json({ error: "Access denied" });
}
