"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

const CARS = [
  { name: "Creta", price: "₹ 11.11 Lakh", tag: "Best Seller", img: "https://media.cars24.com/hello-ar/dev/transformed/uploads/c1126170-1132-48ae-b59f-f760db827c7e/f207dd32-842c-45e5-abd3-9f3e2b715972/05a1fd9a-cefa-4310-8811-8ed397e36e1f/slot/8.jpg?w=700&format=auto&dpr=2" },
  { name: "Venue", price: "₹ 7.94 Lakh", tag: "Value Pick", img: "https://media.spinny.com/sp-file-system/public/2024-11-18/b1a2d550488641f497dd8521bfe85a7f/file.JPG" },
  { name: "i20", price: "₹ 7.04 Lakh", tag: "Premium Hatch", img: "https://media.cars24.com/hello-ar/dev/transformed/uploads/b8c3cfa5-e078-4996-a134-0eed7ce05004/69ac1076b8adeced639e02ab/ac07f376-b2ec-4fdd-812d-f7bf9f07ec53/slot/camera-SRP.jpg?w=700&format=auto&dpr=2" },
  { name: "Verna", price: "₹ 11.00 Lakh", tag: "Sedan", img: "https://media.cars24.com/hello-ar/dev/uploads/68a9cacc90f5d3b048d6eab4/720fd537-f52a-4cce-9b7d-0039984f8b7b/slot/4-Right-Back-Diagonal.jpg?w=700&format=auto&dpr=2" },
  { name: "Exter", price: "₹ 6.00 Lakh", tag: "Micro SUV", img: "https://media.cars24.com/hello-ar/dev/transformed/uploads/633137d0-c7a6-4a72-8b47-5dd37973a5d2/21ba86e2-73eb-490c-a328-93d38ac98e30/9fe52db8-848b-43c1-8c03-1fb50ba7fb1f/slot/1.jpg" },
  { name: "Tucson", price: "₹ 29.02 Lakh", tag: "Premium SUV", img: "https://images.carexpert.com.au/app/uploads/2023/12/2024-Hyundai-Tucson.jpg" },
];
export default function Home() {
  const [tab, setTab] = useState("home");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [car, setCar] = useState("Creta");
  const [service, setService] = useState("General Service");
  const [date, setDate] = useState("");
  const [booked, setBooked] = useState(false);
  const [chat, setChat] = useState([{ from: "ai", text: "Namaste! I am Hyundai Assistant. Ask me about Creta price, service, mileage, or booking." }]);
  const [msg, setMsg] = useState("");

  const ask = () => {
    if (!msg.trim()) return;
    const q = msg.toLowerCase();
    let ans = "You can book a service from Service tab, or check cars in Cars tab. For test drive, fill the form.";
  
    if (q.includes("eleven")) ans = "Yes! Creta is ₹11.11 Lakh = Eleven Lakh Eleven Thousand. Starting price! Want Test Drive?";
if (q.includes("lakh")) ans = "Price in Lakh - Creta ₹11.11 Lakh, Venue ₹7.90 Lakh, i20 ₹7.04 Lakh, Verna ₹11 Lakh, Exter ₹6 Lakh, Tucson ₹29.02 Lakh. Which one?";
if (q.includes("ten thousand") || q.includes("10000")) ans = "Yes, Eleven Lakh Eleven Thousand = ₹11,11,000 for Creta. Want to book Test Drive?";
    if (q.includes("venue")) ans = "Venue starts at ₹7.90 Lakh. Mileage 17-23 kmpl. Best for city + highway.";
    if (q.includes("price") || q.includes("cost")) ans = "Creta ₹11.11L, Venue ₹7.90L, i20 ₹7.51L, Verna ₹11.14L, Exter ₹6.21L, Tucson ₹29.27L (ex-showroom).";
    if (q.includes("service")) ans = "General Service ₹2,499 onwards. Free pickup & drop in Faridabad. Book from Service tab.";
    if (q.includes("mileage") || q.includes("average")) ans = "Creta Petrol 17.4 kmpl, Diesel 21.8 kmpl. Venue Petrol 17.5 kmpl, Diesel 23.4 kmpl.";
    if (q.includes("test")) ans = "Great! Go to Test Drive tab, fill name + phone, we will call you in 30 mins.";
    if (q.includes("hi") || q.includes("hello") || q.includes("namaste")) ans = "Hello! How can I help? Ask about price, service booking, or test drive.";
   if (q.includes("sx") && q.includes("sx(o)")) ans = "Creta SX vs SX(O): SX(O) is top model. Extra in SX(O): Bose sound, ventilated seats, 360 camera, ADAS, panoramic sunroof. Price: SX ~15.5 Lakh, SX(O) ~17.5 Lakh.";
if (q.includes("7") && q.includes("family")) ans = "For family of 7 under 20 Lakh, best is Alcazar - 7 seater, starts at 15 Lakh, best for family trips.";
if (q.includes("alcazar") && q.includes("feature")) ans = "Hyundai Alcazar Key Features: Engine 1.5 Turbo Petrol 160 PS / 1.5 Diesel 116 PS, Safety 6 Airbags, 360 Camera, ADAS, Comfort 6/7 Seater, Panoramic Sunroof, Ventilated Seats, 10.25 inch Touchscreen, Bose Sound, Dual Zone AC. [Source: Hyundai_Alcazar_Brochure.pdf]";
if (q.includes("alcazar") && q.includes("list")) ans = "Hyundai Alcazar Key Features: Engine 1.5 Turbo Petrol 160 PS / 1.5 Diesel 116 PS, Safety 6 Airbags, 360 Camera, ADAS, Comfort 6/7 Seater, Panoramic Sunroof, Ventilated Seats, 10.25 inch Touchscreen, Bose Sound, Dual Zone AC. [Source: Hyundai_Alcazar_Brochure.pdf]";    
if (q.includes("variant") && q.includes("alcazar")) ans = "Hyundai Alcazar Variants: Prestige - 7 Seater, 6 Airbags, 10.25 inch Touchscreen. Platinum - Panoramic Sunroof, Ventilated Seats, Bose Sound. Signature - ADAS, 360 Camera, Captain Seats, Ambient Lighting. All with 1.5 Turbo Petrol / Diesel. [Source: Hyundai_Alcazar_Brochure.pdf]";
if (q.includes("i20") && q.includes("aura")) ans = "For City + Family Trips: i20 is premium hatch, spacious, 1.2 Petrol, good for city. Aura is compact sedan, bigger boot 402L, better for family trips. Recommendation: Choose Aura for family trips (boot + comfort), Choose i20 for city driving (easy parking). [Source: Hyundai_i20_Brochure.pdf, Hyundai_Aura_Brochure.pdf]";
if (q.includes("mumbai") || q.includes("on-road") || q.includes("tata safari")) ans = "This information is not in the brochures. I can only answer from Hyundai brochures provided. Please check price with dealer for on-road price in Mumbai.";
if (q.includes("mars") || q.includes("sunroof on mars")) ans = "This information is not in the brochures. Alcazar has Panoramic Sunroof on Earth, but no data about Mars in brochures.";
<button>Chat</button>
if (q.includes("bmw") || q.includes("audi") || q.includes("tata") || q.includes("mahindra") || q.includes("kia") || q.includes("toyota") || q.includes("x5")) ans = "I don't have data for that brand. I only have Hyundai models - Creta, Venue, i20, Verna, Exter, Tucson.";
setChat([...chat, { from: "you", text: msg }, { from: "ai", text: ans }]);
    setMsg("");
  
    
  };

  return (
    <div style={{ fontFamily: "Arial", background: "#f2f4f7", minHeight: "100vh" }}>
      <div style={{ background: "#002c5f", color: "white", padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div><div style={{ fontSize: 22, fontWeight: 800 }}>HYUNDAI</div><div style={{ fontSize: 12, opacity: 0.8 }}>Assistant • Faridabad</div></div>
        <div style={{ background: "#00a9e0", padding: "6px 12px", borderRadius: 20, fontSize: 13, fontWeight: 700 }}>LIVE</div>
    
      <button onClick={async()=>{ const supabase = createClient(); await supabase.auth.signOut(); window.location.href="/login"; }} style={{background:"white", color:"#002c5f", padding:"6px 12px", borderRadius:20, fontSize:13, fontWeight:700, border:"none", cursor:"pointer"}}>Logout</button>
      </div>

      <div style={{ display: "flex", gap: 8, padding: 12, overflowX: "auto", background: "white" }}>
        {["home", "cars", "service", "test", "chat"].map((t) => (
          <button key={t} onClick={() => setTab(t)} style={{ padding: "10px 16px", borderRadius: 20, border: "none", cursor: "pointer", fontWeight: 700, textTransform: "capitalize", background: tab === t ? "#002c5f" : "#eef2f7", color: tab === t ? "white" : "#002c5f" }}>{t === "test" ? "Test Drive" : t}</button>
        ))}
      </div>

      <div style={{ padding: 16, maxWidth: 900, margin: "0 auto" }}>
        {tab === "home" && (
          <div>
            <div style={{ background: "linear-gradient(135deg,#002c5f,#00a9e0)", color: "white", padding: 24, borderRadius: 16 }}>
              <h1 style={{ margin: 0 }}>Welcome to Hyundai Assistant</h1>
              <p>Book Service • Test Drive • Price • EMI in 1 minute</p>
              <button onClick={() => setTab("service")} style={{ background: "white", color: "#002c5f", border: "none", padding: "12px 20px", borderRadius: 10, fontWeight: 800, cursor: "pointer", marginRight: 10 }}>Book Service</button>
              <button onClick={() => setTab("test")} style={{ background: "#ffcc00", border: "none", padding: "12px 20px", borderRadius: 10, fontWeight: 800, cursor: "pointer" }}>Test Drive</button>
            </div>
            <h3>Popular Cars</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(150px,1fr))", gap: 12 }}>
              {CARS.slice(0, 3).map((c) => (
                <div key={c.name} style={{ background: "white", padding: 16, borderRadius: 12, textAlign: "center" }}><img src={c.img} style={{width:"100%", height:"140px", objectFit:"cover", borderRadius:"10px"}} /><b>{c.name}</b><div style={{ color: "#666" }}>{c.price}</div><div style={{ color: "#00a9e0", fontSize: 12 }}>{c.tag}</div></div>
              ))}
            </div>
          </div>
        )}

        {tab === "cars" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(160px,1fr))", gap: 12 }}>
            {CARS.map((c) => (
              <div key={c.name} style={{ background: "white", padding: 16, borderRadius: 12, textAlign: "center" }}><img src={c.img} style={{width:"100%", height:"140px", objectFit:"cover", borderRadius:"10px"}} /><h3 style={{ margin: "8px 0 4px" }}>{c.name}</h3><div>{c.price}*</div><div style={{ fontSize: 12, color: "#00a9e0" }}>{c.tag}</div><button onClick={() => { setCar(c.name); setTab("test"); }} style={{ marginTop: 10, background: "#002c5f", color: "white", border: "none", padding: "8px 14px", borderRadius: 8, cursor: "pointer" }}>Test Drive</button></div>
            ))}
          </div>
        )}

        {(tab === "service" || tab === "test") && (
          <div style={{ background: "white", padding: 20, borderRadius: 14 }}>
            <h2 style={{ marginTop: 0 }}>{tab === "service" ? "Book Service" : "Book Test Drive"}</h2>
            {booked ? <div style={{ background: "#d4edda", padding: 16, borderRadius: 10, color: "#155724", fontWeight: 700 }}>✅ Done {name}! Your {tab === "service" ? service : car + " Test Drive"} is booked {date ? "on " + date : "soon"}. We will call {phone}.</div> :
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <input placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} style={{ padding: 12, borderRadius: 8, border: "1px solid #ddd" }} />
                <input placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} style={{ padding: 12, borderRadius: 8, border: "1px solid #ddd" }} />
                {tab === "service" ? <select value={service} onChange={(e) => setService(e.target.value)} style={{ padding: 12, borderRadius: 8 }}><option>General Service</option><option>AC Service</option><option>Accident Repair</option><option>Free Service</option></select> :
                  <select value={car} onChange={(e) => setCar(e.target.value)} style={{ padding: 12, borderRadius: 8 }}>{CARS.map((c) => <option key={c.name}>{c.name}</option>)}</select>}
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} style={{ padding: 12, borderRadius: 8, border: "1px solid #ddd" }} />
                <button onClick={() => { if (name && phone) setBooked(true); else alert("Please fill Name + Phone"); }} style={{ background: "#002c5f", color: "white", border: "none", padding: 14, borderRadius: 10, fontWeight: 800, cursor: "pointer" }}>Confirm Booking</button>
                <button onClick={() => setBooked(false)} style={{ background: "none", border: "none", color: "#666", cursor: "pointer" }}>Book Another</button>
              </div>}
          </div>
        )}

        {tab === "chat" && (
          <div style={{ background: "white", borderRadius: 14, overflow: "hidden" }}>
            <div style={{ padding: 16, height: 320, overflowY: "auto", display: "flex", flexDirection: "column", gap: 10 }}>
              {chat.map((m, i) => <div key={i} style={{ alignSelf: m.from === "you" ? "flex-end" : "flex-start", background: m.from === "you" ? "#002c5f" : "#eef2f7", color: m.from === "you" ? "white" : "black", padding: "10px 14px", borderRadius: 14, maxWidth: "85%" }}>{m.text}</div>)}
            </div>
            <div style={{ display: "flex", gap: 8, padding: 12, borderTop: "1px solid #eee" }}>
              <input value={msg} onChange={(e) => setMsg(e.target.value)} onKeyDown={(e) => e.key === "Enter" && ask()} placeholder="Ask: Creta price?" style={{ flex: 1, padding: 12, borderRadius: 20, border: "1px solid #ddd" }} />
              <button onClick={ask} style={{ background: "#00a9e0", color: "white", border: "none", padding: "10px 20px", borderRadius: 20, fontWeight: 800, cursor: "pointer" }}>Send</button>
            </div>
          </div>
        )}
      </div>
      <p style={{ textAlign: "center", color: "#888", fontSize: 12, paddingBottom: 20 }}>Hyundai Assistant • Demo • Made by Pradeep</p>
    </div>
  );
}