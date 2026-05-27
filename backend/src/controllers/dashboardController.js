import { asyncHandler } from "../utils/asyncHandler.js";
import { buildDashboard } from "../services/dashboardService.js";

export const getDashboard = asyncHandler(async (req, res) => {
  const dashboard = await buildDashboard(req.user._id);
  res.json(dashboard);
});
