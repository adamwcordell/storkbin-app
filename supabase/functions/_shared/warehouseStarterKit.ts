/** Assignment statuses after starter-kit bin QR stickers (not warehouse pick/stage). */
const STARTER_KIT_POST_QR_ASSIGNMENT_STATUSES = new Set([
  "qr_applied",
  "outbound_labeled",
  "label_verified",
]);

/**
 * True when this box is on starter-kit outbound prep (empty bins to new customer),
 * not a stored bin "send me my bin" outbound.
 */
export const isStarterKitOutboundBox = (
  fulfillmentStatus: unknown,
  assignmentStatus: unknown,
): boolean => {
  const fulfillment = String(fulfillmentStatus || "").trim();
  const assignment = String(assignmentStatus || "").trim();
  if (fulfillment === "paid_waiting_to_ship_bin") return true;
  if (
    fulfillment === "label_created" &&
    STARTER_KIT_POST_QR_ASSIGNMENT_STATUSES.has(assignment)
  ) {
    return true;
  }
  return false;
};
