import mongoose from "mongoose"

const AnalyticsSchema = new mongoose.Schema(
  {
    totalViews: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
)

export default mongoose.models.Analytics || mongoose.model("Analytics", AnalyticsSchema)
