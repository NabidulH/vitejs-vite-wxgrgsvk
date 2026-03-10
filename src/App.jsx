import { useState, useEffect } from 'react'
import './App.css'

const CARDS = [
  {
    name: "Chase Sapphire Reserve",
    perks: "3x Travel & Dining • $300 Annual Travel Credit",
    renderCard: (tilt, isHovering, shinePos) => (
      <div style={{
        width: "380px", height: "240px", borderRadius: "18px",
        background: "linear-gradient(135deg, #0a0f1e 0%, #0d1a3a 40%, #0a2456 70%, #061840 100%)",
        padding: "1.6rem 1.8rem", cursor: "pointer", position: "relative", overflow: "hidden",
        boxShadow: isHovering ? "0 40px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(201,170,113,0.3)" : "0 20px 50px rgba(0,0,0,0.4), 0 0 0 1px rgba(201,170,113,0.15)",
        transform: "perspective(1200px) rotateX(" + tilt.x + "deg) rotateY(" + tilt.y + "deg) scale(" + (isHovering ? 1.06 : 1) + ")",
        transition: isHovering ? "transform 0.08s ease, box-shadow 0.3s" : "transform 0.7s ease, box-shadow 0.3s",
        display: "flex", flexDirection: "column", justifyContent: "space-between",
      }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "18px", pointerEvents: "none", background: "radial-gradient(circle at " + shinePos.x + "% " + shinePos.y + "%, rgba(201,170,113,0.18) 0%, transparent 60%)" }} />
        <div style={{ position: "absolute", inset: 0, borderRadius: "18px", pointerEvents: "none", background: "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 50%)" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", position: "relative", zIndex: 2 }}>
          <div>
            <div style={{ fontSize: "0.7rem", letterSpacing: "0.2em", color: "#c9aa71", fontWeight: 800, fontFamily: "Georgia, serif" }}>CHASE</div>
            <div style={{ fontSize: "0.5rem", letterSpacing: "0.15em", color: "rgba(255,255,255,0.5)", marginTop: "2px" }}>SAPPHIRE RESERVE</div>
          </div>
          <Chip />
        </div>
        <div style={{ display: "flex", gap: "1.2rem", position: "relative", zIndex: 2 }}>
          {["****", "****", "****", "4892"].map((g, i) => <span key={i} style={{ fontFamily: "Courier New, monospace", fontSize: "1.1rem", letterSpacing: "0.15em", color: "rgba(255,255,255,0.9)" }}>{g}</span>)}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", position: "relative", zIndex: 2 }}>
          <div>
            <div style={{ fontSize: "0.45rem", color: "rgba(255,255,255,0.4)", letterSpacing: "0.1em", marginBottom: "3px" }}>CARD HOLDER</div>
            <div style={{ fontSize: "0.65rem", color: "#fff", letterSpacing: "0.1em", fontWeight: 600 }}>NABIDUL HAQUE</div>
          </div>
          <div>
            <div style={{ fontSize: "0.45rem", color: "rgba(255,255,255,0.4)", letterSpacing: "0.1em", marginBottom: "3px" }}>EXPIRES</div>
            <div style={{ fontSize: "0.65rem", color: "#fff" }}>12/28</div>
          </div>
          <div style={{ fontFamily: "Georgia, serif", fontSize: "1.3rem", fontWeight: 900, color: "#fff", fontStyle: "italic" }}>VISA</div>
        </div>
      </div>
    )
  },
  {
    name: "Amex Platinum",
    perks: "5x Flights • $200 Airline Credit • Airport Lounge Access",
    renderCard: (tilt, isHovering, shinePos) => (
      <div style={{
        width: "380px", height: "240px", borderRadius: "18px",
        background: "linear-gradient(160deg, #8a9db5 0%, #a8bece 20%, #c8dae8 40%, #dce8f0 55%, #c0d2e0 70%, #a0b8cc 85%, #8898b0 100%)",
        padding: "1.6rem 1.8rem", cursor: "pointer", position: "relative", overflow: "hidden",
        boxShadow: isHovering ? "0 40px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.5)" : "0 20px 50px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.3)",
        transform: "perspective(1200px) rotateX(" + tilt.x + "deg) rotateY(" + tilt.y + "deg) scale(" + (isHovering ? 1.06 : 1) + ")",
        transition: isHovering ? "transform 0.08s ease, box-shadow 0.3s" : "transform 0.7s ease, box-shadow 0.3s",
        display: "flex", flexDirection: "column", justifyContent: "space-between",
      }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "18px", pointerEvents: "none", background: "radial-gradient(ellipse at " + shinePos.x + "% " + shinePos.y + "%, rgba(255,255,255,0.45) 0%, transparent 55%)" }} />
        <div style={{ position: "absolute", inset: 0, borderRadius: "18px", pointerEvents: "none", background: "linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 40%, rgba(255,255,255,0.1) 100%)" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", position: "relative", zIndex: 2 }}>
          <div style={{ fontSize: "0.75rem", letterSpacing: "0.18em", color: "#1a2a3a", fontWeight: 800, fontFamily: "Georgia, serif" }}>AMERICAN EXPRESS</div>
          <Chip dark />
        </div>
        <div style={{ position: "relative", zIndex: 2 }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", position: "relative", zIndex: 2 }}>
          <div>
            <div style={{ fontFamily: "Courier New, monospace", fontSize: "0.85rem", letterSpacing: "0.15em", color: "rgba(26,42,58,0.8)", marginBottom: "0.5rem" }}>**** **** **** 3742</div>
            <div style={{ fontSize: "0.65rem", color: "#1a2a3a", letterSpacing: "0.1em", fontWeight: 700 }}>NABIDUL HAQUE</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: "0.42rem", color: "rgba(26,42,58,0.5)", letterSpacing: "0.08em", marginBottom: "2px" }}>MEMBER SINCE</div>
            <div style={{ fontSize: "0.6rem", color: "#1a2a3a", fontWeight: 600 }}>09/24</div>
            <div style={{ fontSize: "0.5rem", color: "rgba(26,42,58,0.6)", letterSpacing: "0.12em", marginTop: "4px", fontWeight: 700 }}>AMEX</div>
          </div>
        </div>
      </div>
    )
  },
  {
    name: "Bilt Mastercard Palladium",
    perks: "1x Rent Points • 3x Dining • 2x Travel • No Annual Fee",
    renderCard: (tilt, isHovering, shinePos) => (
      <div style={{
        width: "380px", height: "240px", borderRadius: "18px",
        background: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 25%, #3a3a3a 50%, #2a2a2a 75%, #1a1a1a 100%)",
        padding: "1.6rem 1.8rem", cursor: "pointer", position: "relative", overflow: "hidden",
        boxShadow: isHovering ? "0 40px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(210,210,210,0.5)" : "0 20px 50px rgba(0,0,0,0.6), 0 0 0 1px rgba(180,180,180,0.25)",
        transform: "perspective(1200px) rotateX(" + tilt.x + "deg) rotateY(" + tilt.y + "deg) scale(" + (isHovering ? 1.06 : 1) + ")",
        transition: isHovering ? "transform 0.08s ease, box-shadow 0.3s" : "transform 0.7s ease, box-shadow 0.3s",
        display: "flex", flexDirection: "column", justifyContent: "space-between",
      }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "18px", pointerEvents: "none", background: "radial-gradient(ellipse at " + shinePos.x + "% " + shinePos.y + "%, rgba(220,220,220,0.15) 0%, transparent 55%)" }} />
        <div style={{ position: "absolute", inset: 0, borderRadius: "18px", pointerEvents: "none", background: "linear-gradient(135deg, rgba(255,255,255,0.07) 0%, transparent 50%, rgba(255,255,255,0.03) 100%)" }} />
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, borderRadius: "18px", pointerEvents: "none", background: "repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(255,255,255,0.01) 2px, rgba(255,255,255,0.01) 4px)" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", position: "relative", zIndex: 2 }}>
          <div>
            <div style={{ fontSize: "0.85rem", letterSpacing: "0.25em", color: "#e0e0e0", fontWeight: 900, fontFamily: "Georgia, serif" }}>BILT</div>
            <div style={{ fontSize: "0.45rem", letterSpacing: "0.2em", color: "rgba(255,255,255,0.4)", marginTop: "2px" }}>PALLADIUM</div>
          </div>
          <Chip />
        </div>
        <div style={{ display: "flex", gap: "1.2rem", position: "relative", zIndex: 2 }}>
          {["****", "****", "****", "7829"].map((g, i) => <span key={i} style={{ fontFamily: "Courier New, monospace", fontSize: "1.1rem", letterSpacing: "0.15em", color: "rgba(255,255,255,0.85)" }}>{g}</span>)}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", position: "relative", zIndex: 2 }}>
          <div>
            <div style={{ fontSize: "0.45rem", color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em", marginBottom: "3px" }}>CARD HOLDER</div>
            <div style={{ fontSize: "0.65rem", color: "#e0e0e0", letterSpacing: "0.1em", fontWeight: 600 }}>NABIDUL HAQUE</div>
          </div>
          <div>
            <div style={{ fontSize: "0.45rem", color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em", marginBottom: "3px" }}>EXPIRES</div>
            <div style={{ fontSize: "0.65rem", color: "#e0e0e0" }}>12/28</div>
          </div>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#b0b0b0", opacity: 0.85 }} />
            <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#d8d8d8", opacity: 0.85, marginLeft: "-10px" }} />
          </div>
        </div>
      </div>
    )
  },
  {
    name: "Amex Gold",
    perks: "4x Dining and Groceries • $120 Annual Dining Credit",
    renderCard: (tilt, isHovering, shinePos) => (
      <div style={{
        width: "380px", height: "240px", borderRadius: "18px",
        background: "linear-gradient(135deg, #c8960c 0%, #e2a91a 20%, #f0c040 45%, #e8b820 65%, #c8900a 85%, #a87008 100%)",
        padding: "1.6rem 1.8rem", cursor: "pointer", position: "relative", overflow: "hidden",
        boxShadow: isHovering ? "0 40px 80px rgba(184,134,11,0.5), 0 0 0 1px rgba(255,220,100,0.4)" : "0 20px 50px rgba(184,134,11,0.35), 0 0 0 1px rgba(255,220,100,0.2)",
        transform: "perspective(1200px) rotateX(" + tilt.x + "deg) rotateY(" + tilt.y + "deg) scale(" + (isHovering ? 1.06 : 1) + ")",
        transition: isHovering ? "transform 0.08s ease, box-shadow 0.3s" : "transform 0.7s ease, box-shadow 0.3s",
        display: "flex", flexDirection: "column", justifyContent: "space-between",
      }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "18px", pointerEvents: "none", background: "radial-gradient(ellipse at " + shinePos.x + "% " + shinePos.y + "%, rgba(255,240,160,0.4) 0%, transparent 55%)" }} />
        <div style={{ position: "absolute", inset: 0, borderRadius: "18px", pointerEvents: "none", background: "linear-gradient(135deg, rgba(255,255,255,0.2) 0%, transparent 50%, rgba(0,0,0,0.1) 100%)" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", position: "relative", zIndex: 2 }}>
          <div style={{ fontSize: "0.75rem", letterSpacing: "0.18em", color: "rgba(0,0,0,0.7)", fontWeight: 800, fontFamily: "Georgia, serif" }}>AMERICAN EXPRESS</div>
          <Chip />
        </div>
        <div style={{ display: "flex", gap: "1.2rem", position: "relative", zIndex: 2 }}>
          {["****", "****", "****", "3714"].map((g, i) => <span key={i} style={{ fontFamily: "Courier New, monospace", fontSize: "1.1rem", letterSpacing: "0.15em", color: "rgba(0,0,0,0.65)" }}>{g}</span>)}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", position: "relative", zIndex: 2 }}>
          <div>
            <div style={{ fontSize: "0.45rem", color: "rgba(0,0,0,0.4)", letterSpacing: "0.1em", marginBottom: "3px" }}>CARD HOLDER</div>
            <div style={{ fontSize: "0.65rem", color: "rgba(0,0,0,0.75)", letterSpacing: "0.1em", fontWeight: 700 }}>NABIDUL HAQUE</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: "0.42rem", color: "rgba(0,0,0,0.45)", letterSpacing: "0.08em", marginBottom: "2px" }}>MEMBER SINCE</div>
            <div style={{ fontSize: "0.6rem", color: "rgba(0,0,0,0.65)", fontWeight: 600 }}>09/24</div>
            <div style={{ fontSize: "0.5rem", color: "rgba(0,0,0,0.55)", letterSpacing: "0.12em", marginTop: "4px", fontWeight: 700 }}>AMEX</div>
          </div>
        </div>
      </div>
    )
  },
  {
    name: "Capital One Venture X",
    perks: "2x Miles on Everything • $300 Annual Travel Credit",
    renderCard: (tilt, isHovering, shinePos) => (
      <div style={{
        width: "380px", height: "240px", borderRadius: "18px",
        background: "linear-gradient(135deg, #080810 0%, #100820 35%, #180e38 60%, #0e0820 100%)",
        padding: "1.6rem 1.8rem", cursor: "pointer", position: "relative", overflow: "hidden",
        boxShadow: isHovering ? "0 40px 80px rgba(100,80,220,0.4), 0 0 0 1px rgba(140,120,255,0.4)" : "0 20px 50px rgba(0,0,0,0.5), 0 0 0 1px rgba(120,100,220,0.2)",
        transform: "perspective(1200px) rotateX(" + tilt.x + "deg) rotateY(" + tilt.y + "deg) scale(" + (isHovering ? 1.06 : 1) + ")",
        transition: isHovering ? "transform 0.08s ease, box-shadow 0.3s" : "transform 0.7s ease, box-shadow 0.3s",
        display: "flex", flexDirection: "column", justifyContent: "space-between",
      }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "18px", pointerEvents: "none", background: "radial-gradient(circle at " + shinePos.x + "% " + shinePos.y + "%, rgba(140,120,255,0.2) 0%, transparent 55%)" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", position: "relative", zIndex: 2 }}>
          <div>
            <div style={{ fontSize: "0.7rem", letterSpacing: "0.15em", color: "#a090ff", fontWeight: 800, fontFamily: "Georgia, serif" }}>CAPITAL ONE</div>
            <div style={{ fontSize: "0.5rem", letterSpacing: "0.15em", color: "rgba(255,255,255,0.4)", marginTop: "2px" }}>VENTURE X</div>
          </div>
          <Chip />
        </div>
        <div style={{ display: "flex", gap: "1.2rem", position: "relative", zIndex: 2 }}>
          {["****", "****", "****", "4111"].map((g, i) => <span key={i} style={{ fontFamily: "Courier New, monospace", fontSize: "1.1rem", letterSpacing: "0.15em", color: "rgba(255,255,255,0.85)" }}>{g}</span>)}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", position: "relative", zIndex: 2 }}>
          <div>
            <div style={{ fontSize: "0.45rem", color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em", marginBottom: "3px" }}>CARD HOLDER</div>
            <div style={{ fontSize: "0.65rem", color: "#fff", letterSpacing: "0.1em", fontWeight: 600 }}>NABIDUL HAQUE</div>
          </div>
          <div>
            <div style={{ fontSize: "0.45rem", color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em", marginBottom: "3px" }}>EXPIRES</div>
            <div style={{ fontSize: "0.65rem", color: "#fff" }}>12/28</div>
          </div>
          <div style={{ fontFamily: "Georgia, serif", fontSize: "1.3rem", fontWeight: 900, color: "#a090ff", fontStyle: "italic" }}>VISA</div>
        </div>
      </div>
    )
  },
  {
    name: "Citi Double Cash",
    perks: "2% Cash Back • 1% When You Buy + 1% When You Pay",
    renderCard: (tilt, isHovering, shinePos) => (
      <div style={{
        width: "380px", height: "240px", borderRadius: "18px",
        background: "linear-gradient(135deg, #001f6b 0%, #002d99 35%, #0040c0 65%, #0050d8 100%)",
        padding: "1.6rem 1.8rem", cursor: "pointer", position: "relative", overflow: "hidden",
        boxShadow: isHovering ? "0 40px 80px rgba(0,60,180,0.5), 0 0 0 1px rgba(100,150,255,0.3)" : "0 20px 50px rgba(0,0,0,0.4), 0 0 0 1px rgba(80,120,220,0.2)",
        transform: "perspective(1200px) rotateX(" + tilt.x + "deg) rotateY(" + tilt.y + "deg) scale(" + (isHovering ? 1.06 : 1) + ")",
        transition: isHovering ? "transform 0.08s ease, box-shadow 0.3s" : "transform 0.7s ease, box-shadow 0.3s",
        display: "flex", flexDirection: "column", justifyContent: "space-between",
      }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "18px", pointerEvents: "none", background: "radial-gradient(circle at " + shinePos.x + "% " + shinePos.y + "%, rgba(150,180,255,0.18) 0%, transparent 60%)" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", position: "relative", zIndex: 2 }}>
          <div>
            <div style={{ fontSize: "0.7rem", letterSpacing: "0.2em", color: "#fff", fontWeight: 800, fontFamily: "Georgia, serif" }}>CITI</div>
            <div style={{ fontSize: "0.5rem", letterSpacing: "0.15em", color: "rgba(255,255,255,0.45)", marginTop: "2px" }}>DOUBLE CASH CARD</div>
          </div>
          <Chip />
        </div>
        <div style={{ display: "flex", gap: "1.2rem", position: "relative", zIndex: 2 }}>
          {["****", "****", "****", "5412"].map((g, i) => <span key={i} style={{ fontFamily: "Courier New, monospace", fontSize: "1.1rem", letterSpacing: "0.15em", color: "rgba(255,255,255,0.9)" }}>{g}</span>)}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", position: "relative", zIndex: 2 }}>
          <div>
            <div style={{ fontSize: "0.45rem", color: "rgba(255,255,255,0.4)", letterSpacing: "0.1em", marginBottom: "3px" }}>CARD HOLDER</div>
            <div style={{ fontSize: "0.65rem", color: "#fff", letterSpacing: "0.1em", fontWeight: 600 }}>NABIDUL HAQUE</div>
          </div>
          <div>
            <div style={{ fontSize: "0.45rem", color: "rgba(255,255,255,0.4)", letterSpacing: "0.1em", marginBottom: "3px" }}>EXPIRES</div>
            <div style={{ fontSize: "0.65rem", color: "#fff" }}>12/28</div>
          </div>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#eb001b", opacity: 0.9 }} />
            <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#f79e1b", opacity: 0.9, marginLeft: "-10px" }} />
          </div>
        </div>
      </div>
    )
  },
]

function Chip({ dark }) {
  return (
    <div style={{
      width: "44px", height: "34px", borderRadius: "6px",
      background: dark
        ? "linear-gradient(135deg, #8a9db5 0%, #b0c4d4 40%, #8090a8 100%)"
        : "linear-gradient(135deg, #d4af37 0%, #f5e17a 35%, #c8970a 60%, #e8c84a 80%, #b8860b 100%)",
      boxShadow: "inset 0 0 6px rgba(0,0,0,0.2), 0 1px 3px rgba(0,0,0,0.3)",
      display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gridTemplateRows: "1fr 1fr 1fr",
      gap: "2px", padding: "5px",
    }}>
      {[...Array(9)].map((_, i) => (
        <div key={i} style={{ background: i === 4 ? "transparent" : "rgba(0,0,0,0.12)", borderRadius: "1px" }} />
      ))}
    </div>
  )
}

function CardCarousel() {
  const [active, setActive] = useState(0)
  const [isHovering, setIsHovering] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [shinePos, setShinePos] = useState({ x: 50, y: 50 })

  useEffect(() => {
    if (!isHovering) {
      const id = setInterval(() => setActive(prev => (prev + 1) % CARDS.length), 2500)
      return () => clearInterval(id)
    }
  }, [isHovering])

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    setTilt({ x: (py - 0.5) * 22, y: (px - 0.5) * -22 })
    setShinePos({ x: px * 100, y: py * 100 })
  }

  const card = CARDS[active]

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1.25rem" }}>
      <div
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => { setIsHovering(false); setTilt({ x: 0, y: 0 }); setShinePos({ x: 50, y: 50 }) }}
        onMouseMove={handleMouseMove}
      >
        {card.renderCard(tilt, isHovering, shinePos)}
      </div>
      <div style={{ textAlign: "center", maxWidth: "360px" }}>
        <div style={{ fontWeight: 700, fontSize: "0.95rem", marginBottom: "0.3rem", color: "#fff", fontFamily: "Georgia, serif" }}>{card.name}</div>
        <div style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }}>{card.perks}</div>
      </div>
      <div style={{ display: "flex", gap: "0.5rem" }}>
        {CARDS.map((_, i) => (
          <div key={i} onClick={() => setActive(i)} style={{ width: i === active ? "22px" : "8px", height: "8px", borderRadius: "4px", background: i === active ? "#c9aa71" : "rgba(255,255,255,0.25)", cursor: "pointer", transition: "all 0.3s ease" }} />
        ))}
      </div>
    </div>
  )
}

function CreditCalculator() {
  const [cards, setCards] = useState([{ id: 1, balance: "", limit: "" }])
  const [result, setResult] = useState(null)

  const addCard = () => { if (cards.length < 6) setCards([...cards, { id: Date.now(), balance: "", limit: "" }]) }
  const removeCard = (id) => { if (cards.length > 1) setCards(cards.filter(c => c.id !== id)) }
  const updateCard = (id, field, value) => { setCards(cards.map(c => c.id === id ? { ...c, [field]: value } : c)) }

  const calculate = () => {
    const totalBalance = cards.reduce((s, c) => s + (parseFloat(c.balance) || 0), 0)
    const totalLimit = cards.reduce((s, c) => s + (parseFloat(c.limit) || 0), 0)
    if (totalLimit === 0) return
    const ratio = (totalBalance / totalLimit) * 100
    let grade, color, message, tip
    if (ratio <= 10) { grade = "Excellent"; color = "#16a34a"; message = "Your credit utilization is outstanding!"; tip = "You are in the top tier. Keep balances low and your score will continue to climb." }
    else if (ratio <= 30) { grade = "Good"; color = "#2563eb"; message = "Your utilization is healthy and within the ideal range."; tip = "Stay below 30% consistently for the best impact on your credit score." }
    else if (ratio <= 50) { grade = "Fair"; color = "#d97706"; message = "Your utilization is a bit high and may be hurting your score."; tip = "Try to pay down balances to get below 30%. Even small payments help." }
    else { grade = "High"; color = "#dc2626"; message = "Your utilization is hurting your credit score significantly."; tip = "Focus on paying down your highest balance cards first. Contact me for a personalized plan." }
    setResult({ ratio: ratio.toFixed(1), grade, color, message, tip, totalBalance, totalLimit })
  }

  return (
    <div style={{ maxWidth: "680px", margin: "0 auto" }}>
      <div style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.08)", borderRadius: "16px", padding: "2.5rem", boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>
        <div style={{ marginBottom: "1.75rem" }}>
          <h3 style={{ fontFamily: "Georgia, serif", fontSize: "1.4rem", fontWeight: 700, color: "#1a1a2e", marginBottom: "0.5rem" }}>Enter Your Cards</h3>
          <p style={{ color: "#666", fontSize: "0.9rem" }}>Add each credit card balance and limit to calculate your total utilization.</p>
        </div>
        {cards.map((card, index) => (
          <div key={card.id} style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: "0.75rem", marginBottom: "0.75rem", alignItems: "center" }}>
            <div>
              {index === 0 && <div style={{ fontSize: "0.72rem", color: "#888", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "0.4rem" }}>Balance Owed</div>}
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: "0.85rem", top: "50%", transform: "translateY(-50%)", color: "#999", fontSize: "0.9rem" }}>$</span>
                <input type="number" placeholder="0" value={card.balance} onChange={e => updateCard(card.id, "balance", e.target.value)} style={{ width: "100%", padding: "0.75rem 0.75rem 0.75rem 1.75rem", border: "1.5px solid rgba(0,0,0,0.12)", borderRadius: "8px", fontSize: "0.95rem", outline: "none", color: "#1a1a2e", background: "#fafafa" }} />
              </div>
            </div>
            <div>
              {index === 0 && <div style={{ fontSize: "0.72rem", color: "#888", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "0.4rem" }}>Credit Limit</div>}
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: "0.85rem", top: "50%", transform: "translateY(-50%)", color: "#999", fontSize: "0.9rem" }}>$</span>
                <input type="number" placeholder="0" value={card.limit} onChange={e => updateCard(card.id, "limit", e.target.value)} style={{ width: "100%", padding: "0.75rem 0.75rem 0.75rem 1.75rem", border: "1.5px solid rgba(0,0,0,0.12)", borderRadius: "8px", fontSize: "0.95rem", outline: "none", color: "#1a1a2e", background: "#fafafa" }} />
              </div>
            </div>
            <div style={{ marginTop: index === 0 ? "1.4rem" : "0" }}>
              <button onClick={() => removeCard(card.id)} disabled={cards.length === 1} style={{ width: "36px", height: "36px", borderRadius: "8px", border: "1.5px solid rgba(0,0,0,0.1)", background: "#fff", cursor: cards.length === 1 ? "not-allowed" : "pointer", color: cards.length === 1 ? "#ccc" : "#dc2626", fontSize: "1rem", display: "flex", alignItems: "center", justifyContent: "center" }}>x</button>
            </div>
          </div>
        ))}
        <div style={{ display: "flex", gap: "0.75rem", marginTop: "1.25rem" }}>
          <button onClick={addCard} disabled={cards.length >= 6} style={{ flex: 1, padding: "0.8rem", border: "1.5px dashed rgba(0,0,0,0.2)", borderRadius: "8px", background: "transparent", cursor: cards.length >= 6 ? "not-allowed" : "pointer", color: cards.length >= 6 ? "#ccc" : "#666", fontSize: "0.88rem" }}>+ Add Another Card</button>
          <button onClick={calculate} style={{ flex: 2, padding: "0.8rem", border: "none", borderRadius: "8px", background: "#1a1a2e", color: "#fff", cursor: "pointer", fontSize: "0.9rem", fontWeight: 600, fontFamily: "Georgia, serif" }}>Calculate</button>
        </div>
        {result && (
          <div style={{ marginTop: "2rem", paddingTop: "2rem", borderTop: "1px solid rgba(0,0,0,0.08)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.25rem" }}>
              <div>
                <div style={{ fontSize: "0.75rem", color: "#888", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.35rem" }}>Your Utilization Rate</div>
                <div style={{ fontFamily: "Georgia, serif", fontSize: "3rem", fontWeight: 700, color: result.color, lineHeight: 1 }}>{result.ratio}%</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ display: "inline-block", background: result.color + "18", border: "1px solid " + result.color + "40", borderRadius: "100px", padding: "0.3rem 1rem" }}>
                  <span style={{ color: result.color, fontWeight: 700, fontSize: "0.85rem" }}>{result.grade}</span>
                </div>
                <div style={{ fontSize: "0.78rem", color: "#888", marginTop: "0.5rem" }}>${result.totalBalance.toLocaleString()} of ${result.totalLimit.toLocaleString()}</div>
              </div>
            </div>
            <div style={{ height: "10px", background: "#f0f0f0", borderRadius: "10px", overflow: "hidden", marginBottom: "1.25rem" }}>
              <div style={{ height: "100%", width: Math.min(parseFloat(result.ratio), 100) + "%", background: result.color, borderRadius: "10px", transition: "width 0.8s ease" }} />
            </div>
            <div style={{ background: result.color + "08", border: "1px solid " + result.color + "25", borderRadius: "10px", padding: "1.25rem" }}>
              <div style={{ fontWeight: 600, color: "#1a1a2e", marginBottom: "0.4rem", fontSize: "0.95rem" }}>{result.message}</div>
              <div style={{ color: "#555", fontSize: "0.88rem", lineHeight: 1.7 }}>{result.tip}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function App() {
  const [scrollY, setScrollY] = useState(0)
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" })

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div style={{ zoom: 0.9 }}>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Jost:wght@300;400;500;600&display=swap" rel="stylesheet" />
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Jost', sans-serif !important; background: #f9f7f4; }
        .header { background: #0a0f1e !important; border-bottom: 1px solid rgba(255,255,255,0.08) !important; }
        .header .logo { font-family: 'Cormorant Garamond', serif !important; font-size: 1.35rem !important; font-weight: 600 !important; letter-spacing: 0.04em !important; color: #fff !important; cursor: pointer !important; }
        .header .logo span { color: #c9aa71 !important; }
        .header .nav a { font-family: 'Jost', sans-serif !important; font-size: 0.82rem !important; letter-spacing: 0.1em !important; text-transform: uppercase !important; color: rgba(255,255,255,0.6) !important; text-decoration: none !important; transition: color 0.2s !important; }
        .header .nav a:hover { color: #c9aa71 !important; }
        h2 { font-family: 'Cormorant Garamond', serif !important; font-size: 2.5rem !important; font-weight: 600 !important; }
        h3 { font-family: 'Jost', sans-serif !important; font-weight: 600 !important; }
        .footer { background: #0a0f1e !important; color: #fff !important; border-top: 1px solid rgba(255,255,255,0.1) !important; }
        .footer h3, .footer h4 { color: #fff !important; font-family: 'Cormorant Garamond', serif !important; }
        .footer p, .footer a { color: rgba(255,255,255,0.65) !important; font-family: 'Jost', sans-serif !important; text-decoration: none !important; }
        .footer a:hover { color: #c9aa71 !important; }
        .footer-bottom { border-top: 1px solid rgba(255,255,255,0.08) !important; }
        .footer-bottom p { color: rgba(255,255,255,0.35) !important; }
        .footer-section h3 { font-size: 1.1rem !important; margin-bottom: 0.75rem !important; }
        .footer-section h4 { font-size: 0.85rem !important; letter-spacing: 0.1em !important; text-transform: uppercase !important; margin-bottom: 0.75rem !important; color: #c9aa71 !important; }
      `}</style>

      <header className="header">
        <div className="container">
          <div className="logo" onClick={scrollToTop}>NH <span>Consulting</span></div>
          <nav className="nav">
            <a href="#services">Services</a>
            <a href="#calculator">Calculator</a>
            <a href="#financial-literacy">Learn</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <section style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0a0f1e 0%, #0d1a3a 60%, #0a2456 100%)", display: "flex", alignItems: "center", padding: "5rem 2rem 4rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", alignItems: "center" }}>
          <div>
            <div style={{ display: "inline-block", background: "rgba(201,170,113,0.12)", border: "1px solid rgba(201,170,113,0.3)", borderRadius: "100px", padding: "0.35rem 1rem", marginBottom: "1.75rem" }}>
              <span style={{ color: "#c9aa71", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase" }}>Credit and Financial Consulting</span>
            </div>
            <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "4.2rem", fontWeight: 700, lineHeight: 1.1, color: "#fff", marginBottom: "1.5rem", letterSpacing: "-0.01em" }}>
              Master Credit.<br />
              Build Wealth.<br />
              <span style={{ color: "#c9aa71" }}>Live Free.</span>
            </h1>
            <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "1.05rem", lineHeight: 1.85, marginBottom: "2.5rem", maxWidth: "460px", fontFamily: "Jost, sans-serif", fontWeight: 300 }}>
              I am Nabidul Haque — a self-taught credit expert helping everyday people take real control of their financial lives.
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <a href="#contact" style={{ background: "#c9aa71", color: "#0a0f1e", padding: "0.9rem 2rem", fontFamily: "Jost, sans-serif", fontWeight: 600, fontSize: "0.85rem", letterSpacing: "0.08em", textTransform: "uppercase", textDecoration: "none", borderRadius: "4px" }}>Work With Me</a>
              <a href="#services" style={{ background: "transparent", color: "#fff", padding: "0.9rem 2rem", fontFamily: "Jost, sans-serif", fontWeight: 500, fontSize: "0.85rem", letterSpacing: "0.08em", textTransform: "uppercase", textDecoration: "none", border: "1px solid rgba(255,255,255,0.3)", borderRadius: "4px" }}>View Services</a>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1.5rem", marginTop: "3.5rem", paddingTop: "2.5rem", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
              {[["150+", "Clients Helped"], ["$2M+", "Rewards Unlocked"], ["95%", "Satisfaction"]].map(([num, label]) => (
                <div key={label}>
                  <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "2rem", fontWeight: 700, color: "#c9aa71" }}>{num}</div>
                  <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.45)", marginTop: "0.25rem", letterSpacing: "0.06em" }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
            <CardCarousel />
          </div>
        </div>
      </section>

      <section id="services" className="services">
        <div className="container">
          <h2>How I Can Help</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
                  <line x1="1" y1="10" x2="23" y2="10"></line>
                </svg>
              </div>
              <h3>Credit Card Strategy</h3>
              <p>Find the right cards for your lifestyle, maximize rewards on every purchase, and avoid the fees and traps that cost most people thousands every year.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                </svg>
              </div>
              <h3>Credit Score Building</h3>
              <p>Whether starting from scratch or recovering from setbacks, I create a personalized roadmap to elevate your score and unlock better financial opportunities.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 20h9"></path>
                  <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
                </svg>
              </div>
              <h3>Financial Literacy Coaching</h3>
              <p>I break down budgeting, interest, debt cycles, and smart money habits in plain language so you can make confident financial decisions for life.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="calculator" style={{ padding: "5rem 0", background: "#f4f1ec" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2 style={{ fontFamily: "Georgia, serif", fontSize: "2.5rem", fontWeight: 700, color: "#1a1a2e", marginBottom: "0.75rem" }}>Credit Utilization Calculator</h2>
            <p style={{ color: "#666", maxWidth: "500px", margin: "0 auto", lineHeight: 1.7, fontSize: "0.97rem" }}>
              Credit utilization makes up 30% of your credit score. Find out where you stand and what to do about it.
            </p>
          </div>
          <CreditCalculator />
        </div>
      </section>

      <section id="financial-literacy" className="financial-literacy">
        <div className="container">
          <h2>Financial Literacy Hub</h2>
          <p className="section-subtitle">Learn the essentials of smart money management</p>
          <div className="literacy-grid">
            <div className="literacy-card" style={{ opacity: Math.min(1, (scrollY - 1400) / 300), transform: "translateY(" + Math.max(0, 50 - (scrollY - 1400) / 10) + "px)" }}>
              <div className="literacy-number">01</div>
              <h3>Understanding Credit Scores</h3>
              <p>Your credit score is a three-digit number representing your creditworthiness. Factors include payment history (35%), credit utilization (30%), length of history (15%), credit mix (10%), and new inquiries (10%).</p>
              <ul className="tips">
                <li>Pay bills on time consistently</li>
                <li>Keep credit utilization below 30%</li>
                <li>Monitor your credit report annually</li>
              </ul>
            </div>
            <div className="literacy-card" style={{ opacity: Math.min(1, (scrollY - 1550) / 300), transform: "translateY(" + Math.max(0, 50 - (scrollY - 1550) / 10) + "px)" }}>
              <div className="literacy-number">02</div>
              <h3>Budgeting Basics</h3>
              <p>The 50/30/20 rule: allocate 50% of income to needs, 30% to wants, and 20% to savings and debt repayment. Track your spending to identify areas where you can cut costs.</p>
              <ul className="tips">
                <li>Use budgeting apps to track spending</li>
                <li>Review and adjust monthly</li>
                <li>Build an emergency fund</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="about">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>About Nabidul Haque</h2>
              <p>I am a self-taught credit expert who learned the financial system inside and out through research, trial and error, and a genuine obsession with how credit works. I built a system that transformed my own finances, and now I help others do the same.</p>
              <p style={{ color: "#c9aa71", fontStyle: "italic", fontSize: "1.05rem", borderLeft: "3px solid #c9aa71", paddingLeft: "1rem", marginTop: "0.5rem" }}>No jargon. No judgment. Just clear, practical strategies built for real people with real financial situations.</p>              <div className="stats">
                <div className="stat">
                  <div className="stat-number">150
                      +</div>
                  <div className="stat-label">Clients Helped</div>
                </div>
                <div className="stat">
                  <div className="stat-number">$2M+</div>
                  <div className="stat-label">Rewards Unlocked</div>
                </div>
                <div className="stat">
                  <div className="stat-number">95%</div>
                  <div className="stat-label">Satisfaction Rate</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="container">
          <h2>Ready to Take Control?</h2>
          <p className="contact-subtitle">Send a message and I will personally get back to you within 24 hours. No sales pitch — just an honest conversation about your financial goals.</p>
          <form className="contact-form">
            <div className="form-row">
              <input type="text" placeholder="Your Name" className="form-input" required />
              <input type="email" placeholder="Your Email" className="form-input" required />
            </div>
            <textarea placeholder="Tell me about your financial goals and where you are starting from..." className="form-textarea" rows="5" required></textarea>
            <button type="submit" className="submit-button">Send Message</button>
          </form>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
            <h4>NH Consulting</h4>              <p>Credit card strategy and financial literacy consulting for everyday people.</p>
            </div>
            <div className="footer-section">
              <h4>Contact</h4>
              <p>nabidul@nhconsulting.com</p>
            </div>
            <div className="footer-section">
              <h4>Follow Us</h4>
              <div className="social-links">
                <a href="https://www.linkedin.com/in/nabidul-haque-70517a254/" target="_blank" rel="noreferrer">LinkedIn</a>
                <a href="#">Instagram</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>2026 NH Consulting. Nabidul Haque. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App