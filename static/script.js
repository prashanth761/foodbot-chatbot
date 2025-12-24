// ---------- 1. Predefined chatbot data ----------
const chatbotData = {
  main: {
    message:
      "Welcome to our Food Order Enquiry Chatbot! 🍕 How can I help you today?",
    buttons: [
      { text: "Menu & Food", action: "menu_food" },
      { text: "Prices & Offers", action: "prices_offers" },
      { text: "Order & Delivery", action: "order_delivery" },
      { text: "Timings", action: "timings" },
      { text: "Contact & Support", action: "contact_support" },
      { text: "Feedback", action: "feedback" },
      { text: "Exit", action: "exit" },
    ],
  },

  menu_food: {
    message: "What would you like to know about our menu?",
    buttons: [
      { text: "Veg Items", action: "veg_items" },
      { text: "Non-Veg Items", action: "non_veg_items" },
      { text: "Chef Special", action: "chef_special" },
      { text: "Combo Meals", action: "combo_meals" },
      { text: "Kids Menu", action: "kids_menu" },
      { text: "Back", action: "main" },
    ],
  },

  veg_items: {
    message:
      "Our vegetarian items include:\n- Margherita Pizza: ₹1000\n- Veggie Burger: ₹850\n- Paneer Tikka: ₹1250\n- Vegetable Biryani: ₹1200\n\nAll items are freshly prepared with organic ingredients!",
    buttons: [{ text: "Back", action: "main" }],
  },

  non_veg_items: {
    message:
      "Our non-vegetarian items include:\n- Chicken Pizza: ₹1250\n- Beef Burger: ₹1000\n- Chicken Tikka: ₹1500\n- Biryani: ₹1350\n\nSourced from premium suppliers!",
    buttons: [{ text: "Back", action: "main" }],
  },

  chef_special: {
    message:
      "Chef's specials:\n- Truffle Pasta: ₹1850\n- Seafood Platter: ₹2100\n- Gourmet Steak: ₹2350\n- Dessert Platter: ₹1500\n\nLimited availability!",
    buttons: [{ text: "Back", action: "main" }],
  },

  combo_meals: {
    message:
      "Combo meals:\n- Family Combo (Pizza + Burger + Fries): ₹2950\n- Couple's Combo (Pasta + Salad + Drinks): ₹2350\n- Party Combo (Multiple items): ₹4200+\n\nGreat value for groups!",
    buttons: [{ text: "Back", action: "main" }],
  },

  kids_menu: {
    message:
      "Kids menu:\n- Mini Pizza: ₹700\n- Chicken Nuggets: ₹600\n- Ice Cream: ₹450\n- Fruit Platter: ₹500\n\nFun and healthy options for kids!",
    buttons: [{ text: "Back", action: "main" }],
  },

  prices_offers: {
    message: "Check out our prices and current offers!",
    buttons: [
      { text: "Item Prices", action: "item_prices" },
      { text: "Today's Offers", action: "todays_offers" },
      { text: "Minimum Order Value", action: "min_order" },
      { text: "Payment Methods", action: "payment_methods" },
      { text: "Back", action: "main" },
    ],
  },

  item_prices: {
    message:
      "Our price ranges:\n- Veg Items: ₹700 - ₹1250\n- Non-Veg Items: ₹850 - ₹1700\n- Chef Specials: ₹1500 - ₹2100\n- Combo Meals: ₹1700 - ₹2500\n- Kids Menu: ₹500 - ₹850\n\nPrices may vary by location.",
    buttons: [{ text: "Back", action: "main" }],
  },

  todays_offers: {
    message:
      "Today's special offers:\n- 20% off on all pizzas\n- Buy 1 Get 1 Free on burgers\n- Free delivery on orders over ₹2500\n- 10% off for first-time customers\n\nValid till end of day!",
    buttons: [{ text: "Back", action: "main" }],
  },

  min_order: {
    message:
      "Minimum order value for delivery is ₹1250. For pickup, there is no minimum order.",
    buttons: [{ text: "Back", action: "main" }],
  },

  payment_methods: {
    message:
      "We accept:\n- Cash on delivery\n- Credit/Debit cards\n- UPI payments\n- Online wallets (PayPal, etc.)\n- Bank transfers",
    buttons: [{ text: "Back", action: "main" }],
  },

  order_delivery: {
    message: "Information about orders and delivery:",
    buttons: [
      { text: "Order Status", action: "order_status" },
      { text: "Delivery Time", action: "delivery_time" },
      { text: "Cancel Order", action: "cancel_order" },
      { text: "Modify Order", action: "modify_order" },
      { text: "Delivery Areas", action: "delivery_areas" },
      { text: "Back", action: "main" },
    ],
  },

  order_status: {
    message:
      "To check your order status, please call us at +1-234-567-890 or check our mobile app. Provide your order ID for quick assistance.",
    buttons: [{ text: "Back", action: "main" }],
  },

  delivery_time: {
    message:
      "Average delivery time is 30-45 minutes during peak hours and 20-30 minutes otherwise. Express delivery available for ₹450 extra.",
    buttons: [{ text: "Back", action: "main" }],
  },

  cancel_order: {
    message:
      "Orders can be cancelled within 5 minutes of placing. Please call us immediately at +1-234-567-890 to cancel.",
    buttons: [{ text: "Back", action: "main" }],
  },

  modify_order: {
    message:
      "Modifications can be made by calling us right after placing the order. We cannot modify orders once they are prepared.",
    buttons: [{ text: "Back", action: "main" }],
  },

  delivery_areas: {
    message:
      "We deliver to:\n- Downtown\n- Uptown\n- Midtown\n- Riverside\n- Hilltop\n\nWithin a 5km radius. Delivery charges: ₹200-₹450 based on distance.",
    buttons: [{ text: "Back", action: "main" }],
  },

  timings: {
    message: "Our operating hours:",
    buttons: [
      { text: "Opening Hours", action: "opening_hours" },
      { text: "Late Night Delivery", action: "late_night" },
      { text: "Holiday Availability", action: "holiday_avail" },
      { text: "Back", action: "main" },
    ],
  },

  opening_hours: {
    message: "We are open from 11:00 AM to 11:00 PM, Monday to Sunday.",
    buttons: [{ text: "Back", action: "main" }],
  },

  late_night: {
    message:
      "Late night delivery is available until 2:00 AM on Fridays and Saturdays. Regular hours apply on other days.",
    buttons: [{ text: "Back", action: "main" }],
  },

  holiday_avail: {
    message:
      "We are closed on Christmas Day and New Year's Day. Limited service on Thanksgiving and other major holidays. Check our website for updates.",
    buttons: [{ text: "Back", action: "main" }],
  },

  contact_support: {
    message: "Get in touch with us:",
    buttons: [
      { text: "Call Us", action: "call_us" },
      { text: "Email Support", action: "email_support" },
      { text: "WhatsApp Chat", action: "whatsapp_chat" },
      { text: "Restaurant Address", action: "restaurant_address" },
      { text: "Back", action: "main" },
    ],
  },

  call_us: {
    message: "Call us at +1-234-567-890 for any inquiries or orders.",
    buttons: [{ text: "Back", action: "main" }],
  },

  email_support: {
    message: "Email us at support@foodie.com. We respond within 24 hours.",
    buttons: [{ text: "Back", action: "main" }],
  },

  whatsapp_chat: {
    message:
      "Chat with us on WhatsApp: +1-234-567-891. Available 24/7.",
    buttons: [{ text: "Back", action: "main" }],
  },

  restaurant_address: {
    message:
      "Visit us at: 123 Food Street, Gourmet City, GC 12345. We're located in the heart of the city!",
    buttons: [{ text: "Back", action: "main" }],
  },

  feedback: {
    message: "We value your feedback! What would you like to do?",
    buttons: [
      { text: "Rate Order (1-5 stars)", action: "rate_order" },
      { text: "Give Feedback", action: "give_feedback" },
      { text: "Report Issue", action: "report_issue" },
      { text: "Back", action: "main" },
    ],
  },

  rate_order: {
    message: "Please rate your recent order:",
    buttons: [
      { text: "⭐", action: "rated_1" },
      { text: "⭐⭐", action: "rated_2" },
      { text: "⭐⭐⭐", action: "rated_3" },
      { text: "⭐⭐⭐⭐", action: "rated_4" },
      { text: "⭐⭐⭐⭐⭐", action: "rated_5" },
      { text: "Back", action: "main" },
    ],
  },

  rated_1: {
    message:
      "We're sorry to hear that. Thank you for your feedback. We'll work on improving our service.",
    buttons: [{ text: "Back", action: "main" }],
  },
  rated_2: {
    message:
      "Thank you for your rating. We'll strive to do better next time.",
    buttons: [{ text: "Back", action: "main" }],
  },
  rated_3: {
    message:
      "Thank you for your rating. We appreciate your feedback.",
    buttons: [{ text: "Back", action: "main" }],
  },
  rated_4: {
    message:
      "Thank you for the good rating! We're glad you enjoyed your order.",
    buttons: [{ text: "Back", action: "main" }],
  },
  rated_5: {
    message:
      "Thank you for the 5-star rating! We're delighted you loved your order. Come back soon!",
    buttons: [{ text: "Back", action: "main" }],
  },

  give_feedback: {
    message: "How was your overall experience?",
    buttons: [
      { text: "Excellent", action: "feedback_excellent" },
      { text: "Good", action: "feedback_good" },
      { text: "Average", action: "feedback_average" },
      { text: "Poor", action: "feedback_poor" },
      { text: "Back", action: "main" },
    ],
  },

  feedback_excellent: {
    message:
      "Thank you for the excellent feedback! We're thrilled you had a great experience.",
    buttons: [{ text: "Back", action: "main" }],
  },
  feedback_good: {
    message:
      "Thank you for the positive feedback! We appreciate your support.",
    buttons: [{ text: "Back", action: "main" }],
  },
  feedback_average: {
    message:
      "Thank you for your feedback. We'll work on improving to make it better.",
    buttons: [{ text: "Back", action: "main" }],
  },
  feedback_poor: {
    message:
      "We're sorry to hear that. Thank you for letting us know. We'll address this.",
    buttons: [{ text: "Back", action: "main" }],
  },

  report_issue: {
    message: "Please select the issue you encountered:",
    buttons: [
      { text: "Late Delivery", action: "issue_late" },
      { text: "Wrong Order", action: "issue_wrong" },
      { text: "Food Quality", action: "issue_quality" },
      { text: "Customer Service", action: "issue_service" },
      { text: "Back", action: "main" },
    ],
  },

  issue_late: {
    message:
      "We're sorry for the delay. Thank you for reporting. We'll investigate and ensure better timing.",
    buttons: [{ text: "Back", action: "main" }],
  },
  issue_wrong: {
    message:
      "We're sorry for the mix-up. Please contact us immediately for a replacement or refund.",
    buttons: [{ text: "Back", action: "main" }],
  },
  issue_quality: {
    message:
      "We're sorry the quality didn't meet your expectations. We'll review our standards. Please provide more details if possible.",
    buttons: [{ text: "Back", action: "main" }],
  },
  issue_service: {
    message:
      "We're sorry for the poor service. Your feedback helps us improve. We'll address this internally.",
    buttons: [{ text: "Back", action: "main" }],
  },

  exit: {
    message:
      "Thank you for using our Food Order Enquiry Chatbot. Have a great day! 🍕",
    buttons: [{ text: "Start Over", action: "main" }],
  },
};

// ---------- 2. Helpers ----------
function clearButtons() {
  const buttonsDiv = document.getElementById("buttons");
  if (buttonsDiv) buttonsDiv.innerHTML = "";
}

function renderButtons(buttons = []) {
  const buttonsDiv = document.getElementById("buttons");
  if (!buttonsDiv) return;

  buttonsDiv.innerHTML = "";
  buttons.forEach((btn) => {
    const button = document.createElement("button");
    button.className = "chat-button";
    button.innerText = btn.text;
    button.onclick = () => handleButtonClick(btn);
    buttonsDiv.appendChild(button);
  });
}

function showBotMessage(message, buttons = []) {
  const chatBody = document.getElementById("chatBody");
  if (!chatBody) return;

  const botDiv = document.createElement("div");
  botDiv.className = "bot-message";
  botDiv.innerText = message;
  chatBody.appendChild(botDiv);

  if (buttons.length > 0) {
    renderButtons(buttons);
  } else {
    clearButtons();
  }

  chatBody.scrollTop = chatBody.scrollHeight;
}

// ---------- 3. Button click ----------
function handleButtonClick(btn) {
  const chatBody = document.getElementById("chatBody");
  if (!chatBody) return;

  const userDiv = document.createElement("div");
  userDiv.className = "user-message";
  userDiv.innerText = btn.text;
  chatBody.appendChild(userDiv);

  const data = chatbotData[btn.action];
  if (data) {
    showBotMessage(data.message, data.buttons || []);
  } else {
    showBotMessage("Sorry, I didn't understand that option.");
  }
}

// ---------- 4. Text input (demo only, no AI) ----------
function sendMessage() {
  const input = document.getElementById("userInput");
  const chatBody = document.getElementById("chatBody");
  if (!input || !chatBody) return;

  const message = input.value.trim();
  if (message === "") return;

  const userDiv = document.createElement("div");
  userDiv.className = "user-message";
  userDiv.innerText = message;
  chatBody.appendChild(userDiv);

  input.value = "";
  chatBody.scrollTop = chatBody.scrollHeight;

  // Demo bot reply (no API)
  const botDiv = document.createElement("div");
  botDiv.className = "bot-message";
  botDiv.innerText =
    "This is a demo text input. Please use the buttons below to explore options. 😊";
  chatBody.appendChild(botDiv);

  chatBody.scrollTop = chatBody.scrollHeight;
}

// ---------- 5. Init ----------
document.addEventListener("DOMContentLoaded", () => {
  const initialData = chatbotData.main;
  showBotMessage(initialData.message, initialData.buttons);

  const userInput = document.getElementById("userInput");
  if (userInput) {
    userInput.addEventListener("keypress", (event) => {
      if (event.key === "Enter") {
        sendMessage();
      }
    });
  }
});
