export type FieldType = "number" | "select" | "text" | "textarea";

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  default?: string | number;
  placeholder?: string;
  options?: { value: string; label: string }[];
  step?: number;
  suffix?: string;
  hint?: string;
};

export type Result = {
  label: string;
  value: string;
  note?: string;
};

export type Calculator = {
  slug: string;
  name: string;
  category: string;
  short: string;
  description: string;
  keywords: string[];
  fields: Field[];
  compute: (v: Record<string, number | string>) => Result[];
  faq?: { q: string; a: string }[];
};

const fmt = (v: number, d = 2) =>
  Number.isFinite(v)
    ? v.toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: 0 })
    : "—";
const pct = (v: number, d = 2) => `${fmt(v, d)}%`;
const money = (v: number, d = 0) => `₹${fmt(v, d)}`;

export const CALCULATORS: Calculator[] = [
  {
    slug: "bmi-calculator",
    name: "BMI Calculator",
    category: "Health",
    short: "Body Mass Index aur healthy weight range.",
    description:
      "Body Mass Index (BMI) calculator aapki height aur weight se BMI nikalta hai aur healthy weight range, weight category (underweight, normal, overweight, obese) dikhata hai.",
    keywords: ["bmi calculator", "body mass index", "healthy weight", "bmi chart"],
    fields: [
      { name: "unit", label: "Units", type: "select", default: 0, options: [
        { value: "metric", label: "Metric (kg / cm)" },
        { value: "imperial", label: "Imperial (lbs / ft-in)" },
      ]},
      { name: "weight", label: "Weight", type: "number", default: 70, suffix: "kg", step: 0.1 },
      { name: "heightCm", label: "Height (cm)", type: "number", default: 170, suffix: "cm", step: 0.1 },
      { name: "heightFt", label: "Height (feet)", type: "number", default: 5, step: 1 },
      { name: "heightIn", label: "Height (inches)", type: "number", default: 7, step: 1 },
    ],
    compute: (v) => {
      let kg = v.weight;
      let cm = v.heightCm;
      if (v.unit === 1) {
        cm = (v.heightFt * 12 + v.heightIn) * 2.54;
        kg = v.weight * 0.45359237;
      }
      if (cm <= 0 || kg <= 0) return [{ label: "Result", value: "Height aur weight sahi daalein" }];
      const m = cm / 100;
      const bmi = kg / (m * m);
      const minW = 18.5 * m * m;
      const maxW = 24.9 * m * m;
      let cat = "Underweight";
      if (bmi >= 18.5 && bmi < 25) cat = "Normal weight";
      else if (bmi >= 25 && bmi < 30) cat = "Overweight";
      else if (bmi >= 30) cat = "Obese";
      return [
        { label: "Your BMI", value: fmt(bmi, 1) },
        { label: "Category", value: cat },
        { label: "Healthy weight range", value: `${fmt(minW, 1)} – ${fmt(maxW, 1)} kg` },
        { label: "Height", value: `${fmt(cm, 1)} cm` },
        { label: "Weight", value: `${fmt(kg, 1)} kg` },
      ];
    },
    faq: [
      { q: "BMI kaise calculate hota hai?", a: "BMI = weight (kg) ÷ (height in metres)²." },
      { q: "Healthy BMI range kya hai?", a: "18.5 se 24.9 ke beech ka BMI normal weight maana jata hai." },
    ],
  },
  {
    slug: "calorie-calculator",
    name: "Calorie Calculator (BMR + TDEE)",
    category: "Health",
    short: "Daily calorie need, BMR aur TDEE.",
    description:
      "Calorie calculator se age, height, weight aur activity level ke basis par apni daily calorie requirement (TDEE), BMR aur macronutrient split jaanein.",
    keywords: ["calorie calculator", "bmr calculator", "tdee", "daily calorie needs", "macro calculator"],
    fields: [
      { name: "gender", label: "Gender", type: "select", default: 0, options: [
        { value: "male", label: "Male" },
        { value: "female", label: "Female" },
      ]},
      { name: "age", label: "Age", type: "number", default: 25, suffix: "years" },
      { name: "height", label: "Height", type: "number", default: 170, suffix: "cm" },
      { name: "weight", label: "Weight", type: "number", default: 70, suffix: "kg" },
      { name: "activity", label: "Activity Level", type: "select", default: 1, options: [
        { value: "0", label: "Sedentary (no exercise)" },
        { value: "1", label: "Lightly active (1-3 days/week)" },
        { value: "2", label: "Moderately active (3-5 days/week)" },
        { value: "3", label: "Very active (6-7 days/week)" },
        { value: "4", label: "Extra active (physical job)" },
      ]},
      { name: "goal", label: "Goal", type: "select", default: 0, options: [
        { value: "0", label: "Maintain weight" },
        { value: "1", label: "Lose weight" },
        { value: "2", label: "Gain weight" },
      ]},
    ],
    compute: (v) => {
      const bmr = v.gender === 0
        ? 10 * v.weight + 6.25 * v.height - 5 * v.age + 5
        : 10 * v.weight + 6.25 * v.height - 5 * v.age - 161;
      const factor = [1.2, 1.375, 1.55, 1.725, 1.9][Math.round(v.activity)] ?? 1.375;
      const tdee = bmr * factor;
      const target = v.goal === 1 ? tdee - 500 : v.goal === 2 ? tdee + 500 : tdee;
      return [
        { label: "BMR (basal metabolic rate)", value: `${fmt(bmr, 0)} kcal/day` },
        { label: "TDEE (maintenance calories)", value: `${fmt(tdee, 0)} kcal/day` },
        { label: "Target calories", value: `${fmt(target, 0)} kcal/day` },
        { label: "Protein", value: `${fmt((v.weight * (v.goal === 1 ? 1.8 : 1.6)) , 0)} g/day` },
        { label: "Carbs", value: `${fmt((target * 0.5) / 4, 0)} g/day` },
        { label: "Fats", value: `${fmt((target * 0.3) / 9, 0)} g/day` },
      ];
    },
  },
  {
    slug: "age-calculator",
    name: "Age Calculator",
    category: "Date & Time",
    short: "Do dates ke beech exact age aur total days.",
    description:
      "Age calculator se apni current age, total lived days, weeks, months aur agle birthday mein kitne din bache ye sab jaanein.",
    keywords: ["age calculator", "date of birth age", "days between two dates", "next birthday"],
    fields: [
      { name: "dob", label: "Date of Birth", type: "text", default: "1995-01-01", placeholder: "YYYY-MM-DD" },
      { name: "today", label: "Comparison Date", type: "text", default: "2025-01-01", placeholder: "YYYY-MM-DD" },
    ],
    compute: (v) => {
      const dob = new Date(v.dob);
      const today = new Date(v.today);
      if (isNaN(dob.getTime()) || isNaN(today.getTime()))
        return [{ label: "Result", value: "Date YYYY-MM-DD format mein daalein" }];
      const ms = today.getTime() - dob.getTime();
      if (ms < 0) return [{ label: "Result", value: "Comparison date birth date se aage honi chahiye" }];
      let years = today.getFullYear() - dob.getFullYear();
      let months = today.getMonth() - dob.getMonth();
      let days = today.getDate() - dob.getDate();
      if (days < 0) { months--; days += new Date(today.getFullYear(), today.getMonth(), 0).getDate(); }
      if (months < 0) { years--; months += 12; }
      const totalDays = Math.floor(ms / 86400000);
      const nextB = new Date(today.getFullYear(), dob.getMonth(), dob.getDate());
      if (nextB.getTime() < today.getTime()) nextB.setFullYear(nextB.getFullYear() + 1);
      return [
        { label: "Age", value: `${years} years, ${months} months, ${days} days` },
        { label: "Total months", value: `${years * 12 + months} months` },
        { label: "Total weeks", value: `${Math.floor(totalDays / 7)} weeks` },
        { label: "Total days", value: `${fmt(totalDays, 0)} days` },
        { label: "Total hours", value: `${fmt(totalDays * 24, 0)} hours` },
        { label: "Next birthday in", value: `${Math.ceil((nextB.getTime() - today.getTime()) / 86400000)} days` },
      ];
    },
  },
  {
    slug: "date-difference-calculator",
    name: "Date Difference Calculator",
    category: "Date & Time",
    short: "Do dates ke beech kitne din, hafte aur mahine.",
    description:
      "Date difference calculator se do dates ke beech total days, weeks, months aur years ka exact antar jaanein — project planning aur events ke liye.",
    keywords: ["date difference calculator", "days between dates", "weekday calculator"],
    fields: [
      { name: "from", label: "From Date", type: "text", default: "2025-01-01", placeholder: "YYYY-MM-DD" },
      { name: "to", label: "To Date", type: "text", default: "2025-12-31", placeholder: "YYYY-MM-DD" },
    ],
    compute: (v) => {
      const a = new Date(v.from);
      const b = new Date(v.to);
      if (isNaN(a.getTime()) || isNaN(b.getTime()))
        return [{ label: "Result", value: "Dates YYYY-MM-DD format mein daalein" }];
      const days = Math.round(Math.abs(b.getTime() - a.getTime()) / 86400000);
      const names = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      return [
        { label: "Total days", value: `${fmt(days, 0)}` },
        { label: "Total weeks", value: `${fmt(days / 7, 2)}` },
        { label: "Total months (approx.)", value: `${fmt(days / 30.44, 2)}` },
        { label: "Weekday of first date", value: names[a.getDay()] },
        { label: "Weekday of second date", value: names[b.getDay()] },
      ];
    },
  },
  {
    slug: "percentage-calculator",
    name: "Percentage Calculator",
    category: "Math",
    short: "Percent of, % change aur percent difference.",
    description:
      "Percentage calculator: kisi number ka percentage nikalein, percent increase/decrease calculate karein aur do numbers ka percent difference jaanein.",
    keywords: ["percentage calculator", "percent increase", "percent decrease", "x percent of", "percent difference"],
    fields: [
      { name: "a", label: "Value A", type: "number", default: 250 },
      { name: "b", label: "Value B / Percentage", type: "number", default: 15 },
    ],
    compute: (v) => {
      const res: Result[] = [
        { label: `${fmt(v.b)}% of ${fmt(v.a)}`, value: fmt((v.a * v.b) / 100, 4) },
        { label: `${fmt(v.b)} is what % of ${fmt(v.a)}`, value: pct(v.a ? (v.b / v.a) * 100 : 0, 4) },
        { label: `Increase ${fmt(v.b)}%`, value: fmt(v.a * (1 + v.b / 100), 4) },
        { label: `Decrease ${fmt(v.b)}%`, value: fmt(v.a * (1 - v.b / 100), 4) },
        { label: "Difference (A − B)", value: fmt(v.a - v.b, 4) },
        { label: "Percent difference", value: pct(v.b ? Math.abs((v.a - v.b) / v.b) * 100 : 0, 4) },
      ];
      return res;
    },
  },
  {
    slug: "discount-calculator",
    name: "Discount Calculator",
    category: "Shopping",
    short: "Discount, final price aur savings.",
    description:
      "Discount calculator se original price aur discount percent ke basis par final price, aapki total savings aur discount amount jaanein.",
    keywords: ["discount calculator", "sale price", "savings", "percent off"],
    fields: [
      { name: "price", label: "Original Price", type: "number", default: 1999, suffix: "₹" },
      { name: "discount", label: "Discount (%)", type: "number", default: 20, suffix: "%", step: 0.01 },
      { name: "coupon", label: "Extra Coupon (flat off)", type: "number", default: 0, suffix: "₹" },
    ],
    compute: (v) => {
      const disc = (v.price * v.discount) / 100;
      const after = Math.max(0, v.price - disc);
      const final = Math.max(0, after - v.coupon);
      return [
        { label: "Discount amount", value: money(disc) },
        { label: "Price after discount", value: money(after) },
        { label: "Final price", value: money(final) },
        { label: "Total savings", value: money(v.price - final) },
        { label: "Savings %", value: pct(v.price ? ((v.price - final) / v.price) * 100 : 0) },
      ];
    },
  },
  {
    slug: "emi-calculator",
    name: "Loan EMI Calculator",
    category: "Finance",
    short: "Monthly EMI, total interest aur payment.",
    description:
      "EMI calculator: loan amount, interest rate aur tenure se monthly EMI, total payment aur total interest jaanein. Home loan, car loan aur personal loan ke liye.",
    keywords: ["emi calculator", "loan calculator", "home loan emi", "car loan emi", "emi calculator india"],
    fields: [
      { name: "principal", label: "Loan Amount", type: "number", default: 5000000, suffix: "₹" },
      { name: "rate", label: "Interest Rate (annual %)", type: "number", default: 8.5, suffix: "%", step: 0.1 },
      { name: "years", label: "Tenure (years)", type: "number", default: 20, step: 1 },
    ],
    compute: (v) => {
      const r = v.rate / 12 / 100;
      const y = Math.round(v.years * 12);
      if (v.principal <= 0 || y <= 0) return [{ label: "Result", value: "Loan amount aur tenure daalein" }];
      const emi = r === 0 ? v.principal / y : (v.principal * r * Math.pow(1 + r, y)) / (Math.pow(1 + r, y) - 1);
      const total = emi * y;
      return [
        { label: "Monthly EMI", value: money(emi) },
        { label: "Total interest", value: money(total - v.principal) },
        { label: "Total payment", value: money(total) },
        { label: "Total months", value: `${y}` },
        { label: "Interest on principal", value: pct(v.principal ? ((total - v.principal) / v.principal) * 100 : 0) },
      ];
    },
  },
  {
    slug: "sip-calculator",
    name: "SIP Calculator",
    category: "Finance",
    short: "SIP future value aur returns.",
    description:
      "SIP calculator se monthly mutual fund invest karne par estimated future value, total invested amount aur expected returns jaanein.",
    keywords: ["sip calculator", "mutual fund calculator", "monthly investment", "sip returns"],
    fields: [
      { name: "amount", label: "Monthly SIP", type: "number", default: 5000, suffix: "₹" },
      { name: "rate", label: "Expected Return (% p.a.)", type: "number", default: 12, suffix: "%", step: 0.1 },
      { name: "years", label: "Investment Period (years)", type: "number", default: 10, step: 1 },
    ],
    compute: (v) => {
      const r = v.rate / 12 / 100;
      const m = Math.round(v.years * 12);
      if (v.amount <= 0 || m <= 0) return [{ label: "Result", value: "Amount aur period daalein" }];
      const fv = r === 0 ? v.amount * m : v.amount * ((Math.pow(1 + r, m) - 1) / r) * (1 + r);
      const invested = v.amount * m;
      return [
        { label: "Estimated future value", value: money(fv) },
        { label: "Total invested", value: money(invested) },
        { label: "Estimated returns", value: money(fv - invested) },
        { label: "Wealth multiple", value: `${fmt(fv / invested)}x` },
        { label: "Total months", value: `${m}` },
      ];
    },
  },
  {
    slug: "compound-interest-calculator",
    name: "Compound Interest Calculator",
    category: "Finance",
    short: "CI, future value aur SI comparison.",
    description:
      "Compound interest calculator se principal, rate, tenure aur compounding frequency se future value aur compound interest jaanein.",
    keywords: ["compound interest calculator", "ci calculator", "future value", "compound interest formula"],
    fields: [
      { name: "principal", label: "Principal", type: "number", default: 100000, suffix: "₹" },
      { name: "rate", label: "Rate (% p.a.)", type: "number", default: 10, suffix: "%", step: 0.1 },
      { name: "years", label: "Time (years)", type: "number", default: 5, step: 1 },
      { name: "freq", label: "Compounding", type: "select", default: 2, options: [
        { value: "0", label: "Yearly" },
        { value: "1", label: "Half yearly" },
        { value: "2", label: "Quarterly" },
        { value: "3", label: "Monthly" },
      ]},
    ],
    compute: (v) => {
      const f = [1, 2, 4, 12][Math.round(v.freq)] ?? 4;
      const r = v.rate / 100 / f;
      const per = f * v.years;
      if (v.principal <= 0 || per <= 0) return [{ label: "Result", value: "Principal aur time daalein" }];
      const amount = v.principal * Math.pow(1 + r, per);
      const ci = amount - v.principal;
      const si = v.principal * (v.rate / 100) * v.years;
      return [
        { label: "Compound interest", value: money(ci) },
        { label: "Total amount", value: money(amount) },
        { label: "Simple interest", value: money(si) },
        { label: "CI − SI", value: money(ci - si) },
        { label: "Effective annual rate", value: pct((Math.pow(1 + r, f) - 1) * 100, 4) },
      ];
    },
  },
  {
    slug: "simple-interest-calculator",
    name: "Simple Interest Calculator",
    category: "Finance",
    short: "Simple interest aur maturity amount.",
    description:
      "Simple interest calculator se principal, rate aur time se simple interest aur maturity amount jaanein.",
    keywords: ["simple interest calculator", "si calculator", "maturity amount"],
    fields: [
      { name: "principal", label: "Principal", type: "number", default: 200000, suffix: "₹" },
      { name: "rate", label: "Rate (% p.a.)", type: "number", default: 7, suffix: "%", step: 0.1 },
      { name: "years", label: "Time (years)", type: "number", default: 3, step: 1 },
    ],
    compute: (v) => {
      const si = (v.principal * v.rate * v.years) / 100;
      return [
        { label: "Simple interest", value: money(si) },
        { label: "Maturity amount", value: money(v.principal + si) },
        { label: "Interest per year", value: money((v.principal * v.rate) / 100) },
      ];
    },
  },
  {
    slug: "gst-calculator",
    name: "GST Calculator",
    category: "Finance",
    short: "GST, CGST, SGST aur IGST.",
    description:
      "GST calculator se product price par total GST, CGST, SGST ya IGST amount nikalein — inclusive aur exclusive dono price ke liye.",
    keywords: ["gst calculator", "cgst sgst calculator", "igst calculator", "gst inclusive exclusive"],
    fields: [
      { name: "amount", label: "Amount", type: "number", default: 1199, suffix: "₹" },
      { name: "rate", label: "GST Rate (%)", type: "number", default: 18, suffix: "%", step: 0.01 },
      { name: "mode", label: "Price Type", type: "select", default: 0, options: [
        { value: "ex", label: "GST exclusive" },
        { value: "in", label: "GST inclusive" },
      ]},
      { name: "intra", label: "Tax Type", type: "select", default: 0, options: [
        { value: "intra", label: "Intra-state (CGST + SGST)" },
        { value: "inter", label: "Inter-state (IGST)" },
      ]},
    ],
    compute: (v) => {
      const inclusive = v.mode === 1;
      const gst = inclusive ? (v.amount * v.rate) / (100 + v.rate) : (v.amount * v.rate) / 100;
      const base = v.amount - gst;
      return [
        { label: "Taxable value", value: money(base) },
        { label: "Total GST", value: money(gst) },
        { label: v.intra === 0 ? "CGST" : "IGST", value: money(gst / 2) },
        { label: "SGST", value: money(gst / 2) },
        { label: "Total amount payable", value: money(v.amount) },
      ];
    },
  },
  {
    slug: "profit-loss-calculator",
    name: "Profit & Loss Calculator",
    category: "Finance",
    short: "Profit, loss, margin aur selling price.",
    description:
      "Profit aur loss calculator se cost price aur selling price ke basis par profit/loss amount, profit percentage aur margin jaanein.",
    keywords: ["profit and loss calculator", "profit percentage", "selling price calculator", "margin calculator"],
    fields: [
      { name: "cp", label: "Cost Price", type: "number", default: 800, suffix: "₹" },
      { name: "sp", label: "Selling Price", type: "number", default: 1000, suffix: "₹" },
    ],
    compute: (v) => {
      const diff = v.sp - v.cp;
      const p = v.cp ? (diff / v.cp) * 100 : 0;
      return [
        { label: diff >= 0 ? "Profit" : "Loss", value: money(Math.abs(diff)) },
        { label: "Profit / Loss %", value: pct(Math.abs(p)) },
        { label: "Margin on selling price", value: pct(v.sp ? (diff / v.sp) * 100 : 0) },
        { label: "Selling price for 20% profit", value: money(v.cp * 1.2) },
      ];
    },
  },
  {
    slug: "salary-calculator",
    name: "Salary Calculator",
    category: "Finance",
    short: "CTC se gross aur in-hand salary.",
    description:
      "Salary calculator se apni CTC se gross salary, monthly in-hand salary, PF deduction aur approximate income tax jaanein.",
    keywords: ["salary calculator", "ctc to in hand", "take home salary", "pf calculator", "income tax calculator"],
    fields: [
      { name: "ctc", label: "Annual CTC", type: "number", default: 1200000, suffix: "₹" },
      { name: "basic", label: "Basic % of CTC", type: "number", default: 50, suffix: "%" },
      { name: "pf", label: "PF % (employee)", type: "number", default: 12, suffix: "%" },
      { name: "regime", label: "Tax Regime", type: "select", default: 0, options: [
        { value: "new", label: "New regime (FY 2024-25)" },
        { value: "old", label: "Old regime" },
      ]},
    ],
    compute: (v) => {
      const basic = (v.ctc * v.basic) / 100;
      const pf = (basic * v.pf) / 100;
      const taxableNew = Math.max(0, v.ctc - pf - 75000);
      const taxNew =
        taxableNew <= 300000 ? 0
        : taxableNew <= 700000 ? (taxableNew - 300000) * 0.05
        : taxableNew <= 1000000 ? 20000 + (taxableNew - 700000) * 0.1
        : taxableNew <= 1200000 ? 60000 + (taxableNew - 1000000) * 0.15
        : 92000 + (taxableNew - 1200000) * 0.2;
      const taxableOld = Math.max(0, v.ctc - pf - 50000);
      const taxOld =
        taxableOld <= 250000 ? 0
        : taxableOld <= 500000 ? (taxableOld - 250000) * 0.05
        : taxableOld <= 1000000 ? 12500 + (taxableOld - 500000) * 0.2
        : 37500 + (taxableOld - 1000000) * 0.3;
      const tax = v.regime === 1 ? taxOld : taxNew;
      const cess = tax * 0.04;
      const inHand = v.ctc - pf - tax - cess;
      return [
        { label: "Gross salary (annual)", value: money(v.ctc) },
        { label: "Gross salary (monthly)", value: money(v.ctc / 12) },
        { label: "PF deduction (monthly)", value: money(pf / 12) },
        { label: "Estimated income tax", value: money(tax + cess) },
        { label: "In-hand salary (monthly, approx.)", value: money(inHand / 12) },
      ];
    },
  },
  {
    slug: "area-calculator",
    name: "Area Calculator",
    category: "Geometry",
    short: "Rectangle, circle, triangle ka area.",
    description:
      "Area calculator se rectangle, circle, square, triangle aur trapezoid ka area aur perimeter nikalte hain.",
    keywords: ["area calculator", "rectangle area", "circle area", "triangle area", "perimeter calculator"],
    fields: [
      { name: "shape", label: "Shape", type: "select", default: 0, options: [
        { value: "rect", label: "Rectangle" },
        { value: "circle", label: "Circle" },
        { value: "tri", label: "Triangle" },
        { value: "sq", label: "Square" },
        { value: "trap", label: "Trapezoid" },
      ]},
      { name: "a", label: "Length / Radius / Base", type: "number", default: 10 },
      { name: "b", label: "Width / Height", type: "number", default: 6 },
      { name: "c", label: "Third side (triangle)", type: "number", default: 4 },
    ],
    compute: (v) => {
      const s = Math.round(v.shape);
      if (s === 1) return [
        { label: "Area", value: `${fmt(Math.PI * v.a * v.a)} sq units` },
        { label: "Circumference", value: `${fmt(2 * Math.PI * v.a)} units` },
        { label: "Diameter", value: `${fmt(v.a * 2)} units` },
      ];
      if (s === 2) {
        const p = (v.a + v.b + v.c) / 2;
        const area = Math.sqrt(Math.max(0, p * (p - v.a) * (p - v.b) * (p - v.c)));
        return [
          { label: "Area (Heron's formula)", value: `${fmt(area)} sq units` },
          { label: "Perimeter", value: `${fmt(v.a + v.b + v.c)} units` },
        ];
      }
      if (s === 3) return [
        { label: "Area", value: `${fmt(v.a * v.a)} sq units` },
        { label: "Perimeter", value: `${fmt(4 * v.a)} units` },
      ];
      if (s === 4) return [
        { label: "Area", value: `${fmt(((v.a + v.b) / 2) * v.c)} sq units` },
        { label: "Perimeter", value: `${fmt(v.a + v.b + 2 * v.c)} units` },
      ];
      return [
        { label: "Area", value: `${fmt(v.a * v.b)} sq units` },
        { label: "Perimeter", value: `${fmt(2 * (v.a + v.b))} units` },
      ];
    },
  },
  {
    slug: "volume-calculator",
    name: "Volume Calculator",
    category: "Geometry",
    short: "Box, cylinder, cone, sphere volume.",
    description:
      "Volume calculator se cuboid, cylinder, cone, sphere aur cube ki volume aur surface area nikalte hain.",
    keywords: ["volume calculator", "cylinder volume", "sphere volume", "surface area calculator"],
    fields: [
      { name: "shape", label: "Shape", type: "select", default: 0, options: [
        { value: "box", label: "Cuboid (box)" },
        { value: "cyl", label: "Cylinder" },
        { value: "cone", label: "Cone" },
        { value: "sphere", label: "Sphere" },
        { value: "cube", label: "Cube" },
      ]},
      { name: "a", label: "Length / Radius", type: "number", default: 5 },
      { name: "b", label: "Width", type: "number", default: 4 },
      { name: "c", label: "Height", type: "number", default: 3 },
    ],
    compute: (v) => {
      const s = Math.round(v.shape);
      if (s === 1) return [
        { label: "Volume", value: `${fmt(Math.PI * v.a * v.a * v.c)} cubic units` },
        { label: "Surface area", value: `${fmt(2 * Math.PI * v.a * (v.a + v.c))} sq units` },
      ];
      if (s === 2) return [
        { label: "Volume", value: `${fmt((Math.PI * v.a * v.a * v.c) / 3)} cubic units` },
        { label: "Surface area", value: `${fmt(Math.PI * v.a * (v.a + Math.sqrt(v.a * v.a + v.c * v.c)))} sq units` },
      ];
      if (s === 3) return [
        { label: "Volume", value: `${fmt((4 / 3) * Math.PI * Math.pow(v.a, 3))} cubic units` },
        { label: "Surface area", value: `${fmt(4 * Math.PI * v.a * v.a)} sq units` },
      ];
      if (s === 4) return [
        { label: "Volume", value: `${fmt(v.a * v.a * v.a)} cubic units` },
        { label: "Surface area", value: `${fmt(6 * v.a * v.a)} sq units` },
      ];
      return [
        { label: "Volume", value: `${fmt(v.a * v.b * v.c)} cubic units` },
        { label: "Surface area", value: `${fmt(2 * (v.a * v.b + v.b * v.c + v.a * v.c))} sq units` },
      ];
    },
  },
  {
    slug: "speed-distance-time-calculator",
    name: "Speed, Distance & Time Calculator",
    category: "Everyday",
    short: "Speed, distance aur time mein se koi bhi ek.",
    description:
      "Speed distance time calculator se speed, distance aur time mein se koi bhi do jaankar teesra calculate karein. Train, car aur travel planning ke liye.",
    keywords: ["speed distance time calculator", "speed calculator", "travel time calculator"],
    fields: [
      { name: "speed", label: "Speed (km/h)", type: "number", default: 60 },
      { name: "distance", label: "Distance (km)", type: "number", default: 240 },
      { name: "time", label: "Time (hours)", type: "number", default: 4 },
    ],
    compute: (v) => {
      const res: Result[] = [];
      if (v.distance > 0 && v.time > 0) res.push({ label: "Speed", value: `${fmt(v.distance / v.time)} km/h` });
      if (v.speed > 0 && v.time > 0) res.push({ label: "Distance", value: `${fmt(v.speed * v.time)} km` });
      if (v.speed > 0 && v.distance > 0) {
        const t = v.distance / v.speed;
        const h = Math.floor(t);
        const m = Math.round((t - h) * 60);
        res.push({ label: "Time", value: `${h} hr ${m} min` });
      }
      if (v.speed > 0) res.push({ label: "Speed in m/s", value: `${fmt((v.speed * 1000) / 3600)} m/s` });
      return res.length ? res : [{ label: "Result", value: "Kam se kam ek value daalein" }];
    },
  },
  {
    slug: "fuel-cost-calculator",
    name: "Fuel Cost Calculator",
    category: "Everyday",
    short: "Trip ka fuel cost aur mileage.",
    description:
      "Fuel cost calculator se trip distance, vehicle mileage aur fuel price par total fuel cost jaanein. Daily commute aur road trip planning ke liye.",
    keywords: ["fuel cost calculator", "mileage calculator", "petrol cost", "trip cost calculator"],
    fields: [
      { name: "distance", label: "Distance (km)", type: "number", default: 500 },
      { name: "mileage", label: "Mileage (km/l)", type: "number", default: 18, step: 0.1 },
      { name: "price", label: "Fuel Price (per litre)", type: "number", default: 104, suffix: "₹", step: 0.01 },
      { name: "trips", label: "Number of trips", type: "number", default: 1 },
    ],
    compute: (v) => {
      if (v.mileage <= 0) return [{ label: "Result", value: "Mileage daalein" }];
      const litres = (v.distance * v.trips) / v.mileage;
      const cost = litres * v.price;
      return [
        { label: "Fuel required", value: `${fmt(litres)} litres` },
        { label: "Total fuel cost", value: money(cost) },
        { label: "Cost per km", value: money(v.distance ? cost / v.distance : 0, 2) },
        { label: "Cost per trip", value: money(cost / Math.max(1, v.trips)) },
      ];
    },
  },
  {
    slug: "electricity-bill-calculator",
    name: "Electricity Bill Calculator",
    category: "Everyday",
    short: "Units aur slab se bijli bill.",
    description:
      "Electricity bill calculator se units consumed aur per-unit rate se monthly bijli bill amount aur average per unit cost jaanein.",
    keywords: ["electricity bill calculator", "bijli bill calculator", "units to bill"],
    fields: [
      { name: "units", label: "Units consumed", type: "number", default: 250 },
      { name: "rate", label: "Rate per unit (₹)", type: "number", default: 8.5, suffix: "₹", step: 0.01 },
      { name: "fixed", label: "Fixed charge", type: "number", default: 0, suffix: "₹" },
    ],
    compute: (v) => {
      const bill = v.units * v.rate + v.fixed;
      return [
        { label: "Estimated bill", value: money(bill) },
        { label: "Units", value: `${fmt(v.units, 0)}` },
        { label: "Energy charge", value: money(v.units * v.rate) },
        { label: "Average cost per unit", value: money(v.units ? bill / v.units : 0, 2) },
      ];
    },
  },
  {
    slug: "temperature-converter",
    name: "Temperature Converter",
    category: "Conversion",
    short: "Celsius, Fahrenheit, Kelvin.",
    description:
      "Temperature converter se Celsius, Fahrenheit aur Kelvin mein convert karein. Cooking, weather aur science ke liye handy.",
    keywords: ["temperature converter", "celsius to fahrenheit", "kelvin converter"],
    fields: [
      { name: "value", label: "Temperature value", type: "number", default: 25 },
      { name: "from", label: "From", type: "select", default: 0, options: [
        { value: "c", label: "Celsius (°C)" },
        { value: "f", label: "Fahrenheit (°F)" },
        { value: "k", label: "Kelvin (K)" },
      ]},
    ],
    compute: (v) => {
      const f = Math.round(v.from);
      let c: number;
      if (f === 1) c = ((v.value - 32) * 5) / 9;
      else if (f === 2) c = v.value - 273.15;
      else c = v.value;
      const k = c + 273.15;
      const fh = (c * 9) / 5 + 32;
      return [
        { label: "Celsius", value: `${fmt(c)} °C` },
        { label: "Fahrenheit", value: `${fmt(fh)} °F` },
        { label: "Kelvin", value: `${fmt(k)} K` },
      ];
    },
  },
  {
    slug: "length-converter",
    name: "Length Converter",
    category: "Conversion",
    short: "Feet-inch, meter, cm, inch, mile.",
    description:
      "Length converter se feet, inch, meter, centimeter, kilometer aur miles ke beech convert karein.",
    keywords: ["length converter", "feet to inches", "meters to feet", "unit converter"],
    fields: [
      { name: "value", label: "Value", type: "number", default: 1 },
      { name: "from", label: "From", type: "select", default: 1, options: [
        { value: "m", label: "Meters" },
        { value: "cm", label: "Centimeters" },
        { value: "ft", label: "Feet" },
        { value: "in", label: "Inches" },
        { value: "km", label: "Kilometers" },
        { value: "mi", label: "Miles" },
      ]},
    ],
    compute: (v) => {
      const meters: Record<number, number> = { 0: 1, 1: 0.01, 2: 0.3048, 3: 0.0254, 4: 1000, 5: 1609.344 };
      const m = v.value * (meters[Math.round(v.from)] ?? 1);
      return [
        { label: "Meters", value: `${fmt(m, 4)} m` },
        { label: "Centimeters", value: `${fmt(m * 100, 4)} cm` },
        { label: "Feet", value: `${fmt(m / 0.3048, 4)} ft` },
        { label: "Inches", value: `${fmt(m / 0.0254, 4)} in` },
        { label: "Kilometers", value: `${fmt(m / 1000, 4)} km` },
        { label: "Miles", value: `${fmt(m / 1609.344, 4)} mi` },
      ];
    },
  },
  {
    slug: "weight-converter",
    name: "Weight Converter",
    category: "Conversion",
    short: "Kg, pound, gram, ounce.",
    description:
      "Weight converter se kilogram, pound, gram, ounce aur stone mein convert karein.",
    keywords: ["weight converter", "kg to pounds", "pounds to kg"],
    fields: [
      { name: "value", label: "Value", type: "number", default: 70 },
      { name: "from", label: "From", type: "select", default: 0, options: [
        { value: "kg", label: "Kilograms" },
        { value: "lb", label: "Pounds" },
        { value: "g", label: "Grams" },
        { value: "oz", label: "Ounces" },
        { value: "st", label: "Stone" },
      ]},
    ],
    compute: (v) => {
      const kg: Record<number, number> = { 0: 1, 1: 0.45359237, 2: 0.001, 3: 0.028349523125, 4: 6.35029318 };
      const k = v.value * (kg[Math.round(v.from)] ?? 1);
      return [
        { label: "Kilograms", value: `${fmt(k, 4)} kg` },
        { label: "Pounds", value: `${fmt(k / 0.45359237, 4)} lb` },
        { label: "Grams", value: `${fmt(k * 1000, 2)} g` },
        { label: "Ounces", value: `${fmt(k / 0.028349523125, 4)} oz` },
        { label: "Stone", value: `${fmt(k / 6.35029318, 4)} st` },
      ];
    },
  },
  {
    slug: "time-duration-calculator",
    name: "Time Duration Calculator",
    category: "Date & Time",
    short: "Days ko years/months mein badalna.",
    description:
      "Time duration calculator se total days, hours aur minutes ko weeks, months aur years mein convert karein — sprint planning aur project deadlines ke liye.",
    keywords: ["time duration calculator", "days to years", "hours in weeks", "duration calculator"],
    fields: [
      { name: "days", label: "Days", type: "number", default: 365 },
      { name: "hours", label: "Hours", type: "number", default: 0 },
      { name: "minutes", label: "Minutes", type: "number", default: 0 },
    ],
    compute: (v) => {
      const totalMinutes = v.days * 1440 + v.hours * 60 + v.minutes;
      return [
        { label: "Total minutes", value: `${fmt(totalMinutes, 0)}` },
        { label: "Total hours", value: `${fmt(totalMinutes / 60, 2)}` },
        { label: "Total days", value: `${fmt(totalMinutes / 1440, 3)}` },
        { label: "Total weeks", value: `${fmt(totalMinutes / 10080, 3)}` },
        { label: "Total months (approx.)", value: `${fmt(totalMinutes / 43200, 3)}` },
        { label: "Total years (approx.)", value: `${fmt(totalMinutes / 525600, 3)}` },
      ];
    },
  },
  {
    slug: "lcm-hcf-gcd-calculator",
    name: "LCM & HCF / GCD Calculator",
    category: "Math",
    short: "LCM, HCF aur gcd nikalein.",
    description:
      "LCM aur HCF calculator se do numbers ka least common multiple, greatest common divisor aur unke prime factors jaanein.",
    keywords: ["lcm hcf calculator", "gcd calculator", "least common multiple", "greatest common divisor"],
    fields: [
      { name: "a", label: "First Number", type: "number", default: 12 },
      { name: "b", label: "Second Number", type: "number", default: 18 },
    ],
    compute: (v) => {
      const gcd = (x: number, y: number): number => (y === 0 ? Math.abs(x) : gcd(y, x % y));
      const lcm = (x: number, y: number) => Math.abs(x * y) / gcd(x, y);
      const primeFactors = (x: number): string => {
        const out: string[] = [];
        let n = Math.abs(Math.round(x));
        for (let i = 2; i * i <= n; i++) {
          while (n % i === 0) { out.push(String(i)); n /= i; }
        }
        if (n > 1) out.push(String(n));
        return out.length ? out.join(" × ") : "—";
      };
      return [
        { label: "LCM", value: `${fmt(lcm(v.a, v.b), 0)}` },
        { label: "HCF / GCD", value: `${fmt(gcd(v.a, v.b), 0)}` },
        { label: "Prime factors of A", value: primeFactors(v.a) },
        { label: "Prime factors of B", value: primeFactors(v.b) },
      ];
    },
  },
  {
    slug: "quadratic-equation-calculator",
    name: "Quadratic Equation Calculator",
    category: "Math",
    short: "ax²+bx+c ke roots.",
    description:
      "Quadratic equation calculator se ax² + bx + c = 0 ke roots, discriminant aur vertex jaanein.",
    keywords: ["quadratic equation calculator", "quadratic roots", "discriminant", "solve quadratic"],
    fields: [
      { name: "a", label: "a (x² ka coefficient)", type: "number", default: 1 },
      { name: "b", label: "b (x ka coefficient)", type: "number", default: -5 },
      { name: "c", label: "c (constant)", type: "number", default: 6 },
    ],
    compute: (v) => {
      if (v.a === 0) return [{ label: "Result", value: "a zero na ho, warna equation linear ho jayega" }];
      const d = v.b * v.b - 4 * v.a * v.c;
      if (d < 0) {
        const re = -v.b / (2 * v.a);
        const im = Math.sqrt(-d) / (2 * v.a);
        return [
          { label: "Roots", value: `${fmt(re, 4)} ± ${fmt(Math.abs(im), 4)}i` },
          { label: "Discriminant", value: fmt(d) },
        ];
      }
      const r1 = (-v.b + Math.sqrt(d)) / (2 * v.a);
      const r2 = (-v.b - Math.sqrt(d)) / (2 * v.a);
      return [
        { label: "Root 1", value: fmt(r1, 6) },
        { label: "Root 2", value: fmt(r2, 6) },
        { label: "Discriminant", value: fmt(d) },
        { label: "Sum of roots", value: fmt(r1 + r2, 6) },
        { label: "Product of roots", value: fmt(r1 * r2, 6) },
      ];
    },
  },
  {
    slug: "square-cube-root-calculator",
    name: "Square & Cube Root Calculator",
    category: "Math",
    short: "Square aur cube root nikalein.",
    description:
      "Square root aur cube root calculator se kisi number ka √, ∛, square aur cube nikalte hain.",
    keywords: ["square root calculator", "cube root calculator", "sqrt calculator"],
    fields: [
      { name: "value", label: "Number", type: "number", default: 144 },
    ],
    compute: (v) => [
      { label: "Square root (√)", value: fmt(Math.sqrt(v.value), 6) },
      { label: "Cube root (∛)", value: fmt(Math.cbrt(v.value), 6) },
      { label: "Square (x²)", value: fmt(v.value * v.value, 4) },
      { label: "Cube (x³)", value: fmt(v.value * v.value * v.value, 4) },
    ],
  },
  {
    slug: "trigonometry-calculator",
    name: "Trigonometry Calculator",
    category: "Math",
    short: "Sin, cos, tan aur inverse.",
    description:
      "Trigonometry calculator se angle ke sin, cos, tan ya value ke inverse trigonometric angles jaanein (degrees aur radians dono).",
    keywords: ["trigonometry calculator", "sin cos tan", "inverse sin calculator"],
    fields: [
      { name: "value", label: "Value", type: "number", default: 30 },
      { name: "mode", label: "Mode", type: "select", default: 0, options: [
        { value: "direct", label: "Angle → sin/cos/tan" },
        { value: "inverse", label: "Value → angle (inverse)" },
      ]},
      { name: "unit", label: "Angle unit", type: "select", default: 0, options: [
        { value: "deg", label: "Degrees" },
        { value: "rad", label: "Radians" },
      ]},
    ],
    compute: (v) => {
      const rad = (x: number) => (v.unit === 0 ? (x * Math.PI) / 180 : x);
      const deg = (x: number) => (v.unit === 0 ? x : (x * 180) / Math.PI);
      if (Math.round(v.mode) === 1) {
        const x = Math.max(-1, Math.min(1, v.value));
        return [
          { label: "arcsin", value: `${fmt(deg(Math.asin(x)), 4)}°` },
          { label: "arccos", value: `${fmt(deg(Math.acos(x)), 4)}°` },
          { label: "arctan", value: `${fmt(deg(Math.atan(x)), 4)}°` },
        ];
      }
      const a = rad(v.value);
      return [
        { label: "sin", value: fmt(Math.sin(a), 6) },
        { label: "cos", value: fmt(Math.cos(a), 6) },
        { label: "tan", value: fmt(Math.tan(a), 6) },
      ];
    },
  },
  {
    slug: "percentage-increase-decrease-calculator",
    name: "% Increase / Decrease Calculator",
    category: "Math",
    short: "Change percentage aasan se.",
    description:
      "Percentage increase aur decrease calculator se do numbers ke beech change percent nikalte hain.",
    keywords: ["percentage increase calculator", "percentage decrease calculator", "change percent"],
    fields: [
      { name: "from", label: "From Value", type: "number", default: 80 },
      { name: "to", label: "To Value", type: "number", default: 100 },
    ],
    compute: (v) => {
      const change = v.from === 0 ? 0 : ((v.to - v.from) / Math.abs(v.from)) * 100;
      return [
        { label: "Change %", value: `${change >= 0 ? "+" : ""}${fmt(change)}%` },
        { label: "Direction", value: change >= 0 ? "Increase" : "Decrease" },
        { label: "Absolute change", value: fmt(v.to - v.from) },
        { label: "New value is % of old", value: pct(v.from ? (v.to / v.from) * 100 : 0) },
      ];
    },
  },
  {
    slug: "random-number-generator",
    name: "Random Number Generator",
    category: "Everyday",
    short: "Range aur count ke saath random numbers.",
    description:
      "Random number generator se apni range (min-max) aur number of results choose karke random numbers banayein — draws, quizzes aur testing ke liye.",
    keywords: ["random number generator", "random number picker", "random picker"],
    fields: [
      { name: "min", label: "Minimum", type: "number", default: 1 },
      { name: "max", label: "Maximum", type: "number", default: 100 },
      { name: "count", label: "How many", type: "number", default: 5 },
    ],
    compute: (v) => {
      const min = Math.round(Math.min(v.min, v.max));
      const max = Math.round(Math.max(v.min, v.max));
      const count = Math.max(1, Math.min(50, Math.round(v.count)));
      const out: number[] = [];
      for (let i = 0; i < count; i++) out.push(Math.floor(Math.random() * (max - min + 1)) + min);
      return [
        { label: "Random numbers", value: out.join(", ") },
        { label: "Range", value: `${min} – ${max}` },
        { label: "Count", value: `${count}` },
      ];
    },
  },
  {
    slug: "word-counter",
    name: "Word & Character Counter",
    category: "Content",
    short: "Words, characters aur reading time.",
    description:
      "Word counter se text ke words, characters, sentences, paragraphs aur estimated reading time jaanein — SEO content writing ke liye.",
    keywords: ["word counter", "character counter", "letter counter", "reading time"],
    fields: [{ name: "text", label: "Your text", type: "textarea", default: "" }],
    compute: (v) => {
      const text = String(v.text ?? "");
      const words = text.trim() ? text.trim().split(/\s+/).length : 0;
      const sentences = text.trim() ? text.trim().split(/[.!?]+/).filter((s) => s.trim()).length : 0;
      const paragraphs = text.trim() ? text.trim().split(/\n\s*\n/).filter((p) => p.trim()).length : 0;
      return [
        { label: "Words", value: `${fmt(words, 0)}` },
        { label: "Characters (with spaces)", value: `${fmt(text.length, 0)}` },
        { label: "Characters (without spaces)", value: `${fmt(text.replace(/\s/g, "").length, 0)}` },
        { label: "Sentences", value: `${fmt(sentences, 0)}` },
        { label: "Paragraphs", value: `${fmt(paragraphs, 0)}` },
        { label: "Reading time", value: `${fmt(Math.max(words, 1) / 200, 2)} min` },
      ];
    },
  },
];

export const CATEGORIES = Array.from(new Set(CALCULATORS.map((c) => c.category)));

export function getCalculator(slug: string) {
  return CALCULATORS.find((c) => c.slug === slug);
}

export default CALCULATORS;
