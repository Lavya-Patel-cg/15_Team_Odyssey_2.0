![KitchenCheck banner](banner.svg)

## 🍽️ Problem Statement
A food delivery app shows ⭐ 4.5 stars for a restaurant, but those stars only reflect taste. The kitchen behind it may never have been inspected.

**How will you verify how safe a kitchen is, show it to customers before they order, and warn when its record is out of date?**

## 🤔 Understanding the Problem
- 😋 Taste ratings can be mistaken for safety ratings
- 🔍 Customers cannot tell if a kitchen was ever inspected
- 📅 Old inspections may not reflect present conditions
- ⚠️ Customers get no warning before ordering

## 💡 Our Solution
KitchenCheck shows a separate **Kitchen Safety** status next to the taste rating, with dated evidence.

![How KitchenCheck works](flow.svg)

Lab reports 🧪 and customer complaints 📣 add further evidence. A licence alone does not prove a kitchen is clean.

## 🚦 Safety Status
| Status | Meaning |
|---|---|
| ✅ Verified | Licence active, inspection recent |
| 🕒 Out of Date | Inspection older than 180 days, or licence not re-checked in 7 days |
| ⌛ Expired | Inspection older than 2 years, or kitchen moved |
| ❔ Never Inspected | No inspection on record |
| 🔎 Under Review | 3 or more safety complaints in 30 days |
| 🛠️ Needs Improvement | Low hygiene score |
| ⛔ Blocked | Licence not active or critical failure |

Blocked kitchens cannot take orders. Other unverified statuses show a warning that the customer must confirm. The 180-day, 7-day and complaint limits are our proposed rules.

## 📋 PRD
**🎯 Objective:** Help customers make informed choices by showing safety separately from taste.

**👥 Users:** Customers, restaurant owners, auditors, platform team

| Priority | Requirement |
|---|---|
| 🔴 Must | Safety status on every listing |
| 🔴 Must | Inspection date, agency and licence number |
| 🔴 Must | Automatic out-of-date marking |
| 🔴 Must | Warning or blocking at order time |
| 🔴 Must | Only authorised auditors add inspections |
| 🟡 Should | Renewal reminders to owners |
| 🟡 Should | Re-inspection after repeated complaints |
| 🟢 Could | Lab reports and photo evidence |

**📈 Success Metrics**
- Share of orders from Verified kitchens
- Time taken to re-inspect out-of-date kitchens
- Share of customers who understand the status

**🛡️ Risks and Solutions**
| Risk | Solution |
|---|---|
| Fake certificates | Verify with the issuing source |
| Biased auditors | Rotate agencies, surprise audits |
| False complaints | Accept only from real orders |
| Few inspected kitchens | Clearly show "Never Inspected" |

## 🚀 MVP
1. ⭐ Separate taste rating and safety status
2. 📄 Licence and inspection details
3. ⏰ Out-of-date and expiry warnings
4. 🛑 Order warning or blocking
5. 🧑‍🔬 Authorised inspection entry
6. 📣 Complaint tracking

> The prototype uses sample data and is not yet connected to FSSAI systems. In production, complaints must be limited to real orders.

## 🔮 Future Scope
Official record verification, user logins, SMS and email reminders, lab report checks.

## 🏁 Conclusion
**Good taste is not a safety guarantee.** KitchenCheck gives customers clear, dated information before they order.

