const http = require("http");

const routes = [
  "/",
  "/shop",
  "/shop/royal-kundan-silk-bangle-set",
  "/shop/sunflower-cotton-crochet-tote-bag",
  "/custom-creations",
  "/cart",
  "/checkout",
  "/orders",
  "/profile",
  "/about",
  "/contact",
  "/policies/advance-payment",
  "/policies/shipping",
  "/policies/custom-orders",
  "/policies/cancellation",
  "/policies/privacy",
  "/admin",
  "/admin/orders",
  "/admin/products",
  "/admin/custom-orders",
  "/admin/reviews",
];

async function checkRoute(path) {
  return new Promise((resolve) => {
    http.get(`http://localhost:3000${path}`, (res) => {
      console.log(`[${res.statusCode}] ${path}`);
      resolve(res.statusCode === 200);
    }).on("error", (e) => {
      console.error(`[ERROR] ${path}: ${e.message}`);
      resolve(false);
    });
  });
}

async function run() {
  console.log("Testing Butterfly Boutique routes on production server...");
  let allOk = true;
  for (const r of routes) {
    const ok = await checkRoute(r);
    if (!ok) allOk = false;
  }
  console.log("\nResult:", allOk ? "ALL 21 ROUTES PASSED WITH STATUS 200 OK!" : "SOME FAILED");
  process.exit(allOk ? 0 : 1);
}

run();
