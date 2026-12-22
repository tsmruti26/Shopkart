# 🛒 Shopkart

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Type](https://img.shields.io/badge/Project-Storefront%20Demo-orange)

Shopkart is a storefront demo built with React and Vite. You can explore a searchable product catalog, fill a shopping bag, and follow search links to compare listings on other retailers' websites.

## ✨ Features

| Feature | What you can do |
| --- | --- |
| 🔍 Product catalog | Browse, search, filter and sort products |
| 🛍️ Shopping bag | Choose a quantity and add items to your bag |
| 🔗 Retailer search | Search for a product on seven retailers' websites |
| 🏷️ Catalog matches | See matching Shopkart products and prices next to the retailer links |

## 🧭 How it works

```mermaid
flowchart TD
    A([Open Shopkart]) --> B["Browse, search, filter or sort"]
    B --> C[Pick a product]
    C --> D[Select quantity]
    D --> E[(Shopping bag)]

    A --> F[Search for a product to compare]
    F --> G["Matching Shopkart products and prices"]
    F --> H["Retailer search links"]
    H --> I([Retailer's website])
```

## 🏬 Supported retailers

```mermaid
flowchart LR
    S{{Your product search}}
    S --> A[Amazon India]
    S --> F[Flipkart]
    S --> M[Myntra]
    S --> C[Croma]
    S --> R[Reliance Digital]
    S --> N[Nykaa]
    S --> T[Tira]
```

> **Note:** Retailer searches open on the retailers' own websites. Shopkart does not fetch or verify their prices, availability or delivery details.

## 🚀 Getting started

```bash
npm install    # install dependencies
npm run dev    # start the development server
```

Open the local URL shown in your terminal to view the app.

## ✅ Checks

```bash
npm run lint   # catch code issues
npm run build  # confirm the production build compiles
```
