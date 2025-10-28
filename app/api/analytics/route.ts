import connectDb from "@/dbConfig/dbConfig"
import Analytics from "@/models/Analytics"


export async function GET() {
  await connectDb()

  // Get the single analytics document (create if doesn't exist)
  let analytics = await Analytics.findOne()

  if (!analytics) {
    analytics = await Analytics.create({ totalViews: 1 })
  } else {
    analytics.totalViews += 1
    await analytics.save()
  }

  return new Response(
    JSON.stringify({ totalViews: analytics.totalViews }),
    { status: 200 }
  )
}
