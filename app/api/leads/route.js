export async function POST(req) {
  const { keyword, location, limit, filters } = await req.json();
  const API_KEY = process.env.GOOGLE_API_KEY;

  const MAX_LIMIT = Math.min(limit || 50, 100);

  const { noWebsite = true, hasPhone = false } = filters || {};

  const keywords = [
    keyword,
    "Boutique"
  ];

  let allLeads = [];

  for (let k of keywords) {
    let nextPageToken = null;

    for (let i = 0; i < 3; i++) {
      let url = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${k}+in+${location}&key=${API_KEY}`;

      if (nextPageToken) {
        url += `&pagetoken=${nextPageToken}`;
      }

      const res = await fetch(url);
      const data = await res.json();

      for (let place of data.results) {
        const detailsRes = await fetch(
          `https://maps.googleapis.com/maps/api/place/details/json?place_id=${place.place_id}&fields=name,formatted_phone_number,website,rating&key=${API_KEY}`
        );

        const d = (await detailsRes.json()).result;
        if (!d) continue;

        const lead = {
          name: d.name,
          phone: d.formatted_phone_number || null,
          website: d.website || null,
          rating: d.rating || 0,
        };

        // 🔥 FILTERS
        if (noWebsite && lead.website) continue;
        if (hasPhone && !lead.phone) continue;

        allLeads.push({
          name: lead.name,
          phone: lead.phone || "N/A",
          rating: lead.rating || "N/A",
          website: lead.website ? "Has Website" : "No Website",
        });

        if (allLeads.length >= MAX_LIMIT + 20) break;
      }

      if (allLeads.length >= MAX_LIMIT + 20) break;

      nextPageToken = data.next_page_token;
      if (!nextPageToken) break;

      await new Promise((r) => setTimeout(r, 2000));
    }

    if (allLeads.length >= MAX_LIMIT + 20) break;
  }

  // ✅ REMOVE DUPLICATES
  const unique = Array.from(
    new Map(allLeads.map((item) => [item.name, item])).values()
  );

  const finalLeads = unique.slice(0, MAX_LIMIT);

  return Response.json({ leads: finalLeads });
}