import mongoose from "mongoose";
import HealthResource from "../models/HealthResource.js";
import { ensureResourcesSeeded } from "../services/resourceSeed.js";

export async function listResources(req, res, next) {
  try {
    await ensureResourcesSeeded();

    const { category, q } = req.query;
    const filter = {};

    if (category && category !== "All") {
      filter.category = category;
    }

    if (q && typeof q === "string" && q.trim()) {
      const escaped = q.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(escaped, "i");
      filter.$or = [{ title: regex }, { summary: regex }, { category: regex }];
    }

    const resources = await HealthResource.find(filter).sort({ createdAt: 1 });

    return res.status(200).json({
      success: true,
      resources,
    });
  } catch (error) {
    return next(error);
  }
}

export async function getResourceById(req, res, next) {
  try {
    await ensureResourcesSeeded();
    const { id } = req.params;

    const query = mongoose.isValidObjectId(id)
      ? { $or: [{ _id: id }, { slug: id }] }
      : { slug: id };

    const resource = await HealthResource.findOne(query);
    if (!resource) {
      return res.status(404).json({
        success: false,
        message: "Health resource article not found.",
      });
    }

    return res.status(200).json({
      success: true,
      resource,
    });
  } catch (error) {
    return next(error);
  }
}
