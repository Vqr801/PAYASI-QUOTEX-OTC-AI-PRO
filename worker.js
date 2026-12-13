export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "*";
    const headers = {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin",
      "Content-Type": "application/json; charset=utf-8"
    };
    if (request.method === "OPTIONS") return new Response(null, { headers });
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/")) return new Response("PAYASI OTC API proxy is running", {headers});
    if (!env.OTCHARTS_API_KEY) return new Response(JSON.stringify({error:"Cloudflare Worker Secret OTCHARTS_API_KEY सेट नहीं है।"}), {status:500,headers});
    let target;
    if (url.pathname === "/api/usage") target = "https://otcharts.com/v1/usage";
    else if (url.pathname === "/api/symbols") target = "https://otcharts.com/v1/symbols?venue=quotex";
    else if (url.pathname === "/api/candles") {
      const symbol=url.searchParams.get("symbol");
      const tf=url.searchParams.get("tf") || "60";
      const limit=url.searchParams.get("limit") || "100";
      if (!symbol || !/^[A-Za-z0-9#_]+$/.test(symbol) || !["60","300"].includes(tf)) {
        return new Response(JSON.stringify({error:"अमान्य symbol या timeframe"}), {status:400,headers});
      }
      const q=new URLSearchParams({venue:"quotex",symbol,tf,limit});
      target="https://otcharts.com/v1/candles?"+q.toString();
    } else return new Response(JSON.stringify({error:"Unknown endpoint"}), {status:404,headers});
    try {
      const upstream=await fetch(target,{headers:{"Authorization":"Bearer "+env.OTCHARTS_API_KEY,"Accept":"application/json"}});
      const body=await upstream.text();
      return new Response(body,{status:upstream.status,headers});
    } catch(e) {
      return new Response(JSON.stringify({error:"OTCharts तक कनेक्शन विफल: "+e.message}),{status:502,headers});
    }
  }
};