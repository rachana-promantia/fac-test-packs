const list = root_element.querySelector("#list");

async function draw() {
  const rows = await fac.list("Customer", {
    fields: ["name", "customer_name"],
    order_by: "customer_name asc",
    limit: 20,
  });
  if (rows === null) {
    list.textContent = "You can't read Customers.";
    return;
  }
  list.innerHTML = rows.map((r) => `<li>${frappe.utils.escape_html(r.customer_name)}</li>`).join("");
}

draw();
