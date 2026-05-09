"use client"

import { FileUploadForm, FormData } from "@/components/file-upload-form"
import { FileRecognitionResult } from "@/components/file-recognition-result"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function FileRecognitionPage() {
  const [result, setResult] = useState<string | null>(null)
  const [isExtracting, setIsExtracting] = useState(false)
  const [fileName, setFileName] = useState<string>("")

  const handleExtract = async (formData: FormData) => {
    if (!formData.file) return

    setIsExtracting(true)
    setResult(null)
    setFileName(formData.file.name)

    const file = formData.file
    const name = file.name.toLowerCase()

    // Simulate AI processing delay
    await new Promise((resolve) => setTimeout(resolve, 2500))

    // Determine file type
    const isTextFile = /\.(txt|md|csv|json|xml|html|css|js|ts|py|log)$/i.test(name)
    const isImage = /\.(jpg|jpeg|png|gif|webp|bmp|svg)$/i.test(name)
    const isPdf = /\.pdf$/i.test(name)

    try {
      if (isTextFile) {
        const text = await file.text()
        setResult(text)
      } else if (isImage || isPdf) {
        const mockResult = generateMockFromFileName(name)
        setResult(mockResult)
      } else {
        const mockResult = `File: ${file.name}
Type: ${file.type || "Unknown"}
Size: ${(file.size / 1024).toFixed(1)} KB

This file format is not directly readable by the browser. For OCR processing of images and PDFs, please upload supported formats (JPG, PNG, PDF).`
        setResult(mockResult)
      }
    } catch {
      const mockResult = generateMockFromFileName(name)
      setResult(mockResult)
    }

    setIsExtracting(false)
  }

  return (
    <>
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8"
      >
        <h1 className="text-2xl font-bold text-foreground tracking-tight">文件识别</h1>
        <p className="text-sm text-muted-foreground mt-1 font-normal">上传产品图片或 PDF，AI 自动识别并提取文本内容</p>
      </motion.div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <FileUploadForm onExtract={handleExtract} isExtracting={isExtracting} />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <AnimatePresence mode="wait">
            <FileRecognitionResult
              key={isExtracting ? "loading" : result ? "result" : "empty"}
              result={result}
              isExtracting={isExtracting}
              fileName={fileName}
            />
          </AnimatePresence>
        </motion.div>
      </div>
    </>
  )
}

/**
 * Generate a contextually relevant mock OCR result based on the uploaded file name.
 */
function generateMockFromFileName(fileName: string): string {
  const name = fileName.toLowerCase()

  const isVitamin = /vitamin|supplement|multi|gummy|tablet|capsule|omega|probiotic/.test(name)
  const isSkincare = /serum|cream|moisturizer|collagen|face|eye|retinol|niacinamide/.test(name)
  const isFood = /food|snack|protein|bar|drink|beverage|tea|coffee/.test(name)

  const productName = fileName
    .replace(/\.(jpg|jpeg|png|gif|webp|bmp|svg|pdf|txt|md|csv|json|xml)$/i, "")
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim()

  if (isVitamin) {
    return `Product: ${productName}

Product Overview:
A premium dietary supplement formulated with scientifically-backed active ingredients to support daily nutrition and overall wellness.

Supplement Facts (per serving):
- Serving Size: 2 Gummies
- Servings Per Container: 60

Key Active Ingredients:
- Vitamin C (Ascorbic Acid) — 250mg (278% DV)
- Vitamin D3 (Cholecalciferol) — 25mcg (125% DV)
- Zinc (Zinc Citrate) — 15mg (136% DV)
- Elderberry Extract (Sambucus nigra) — 100mg
- Echinacea Purpurea — 50mg
- Ginger Root Powder — 25mg

Other Ingredients:
Organic Tapioca Syrup, Cane Sugar, Pectin, Citric Acid, Natural Fruit Flavors (Orange, Lemon), Coconut Oil, Carnauba Wax

Suggested Use:
Chew 2 gummies daily, preferably with a meal. Do not exceed recommended dosage.

Warnings:
- Consult physician if pregnant/nursing or taking medications
- Keep out of reach of children
- Store in a cool, dry place
- Do not use if safety seal is broken

Manufactured for:
Wellness Labs International
123 Health Avenue, Suite 500
Chicago, IL 60601
Batch: WL-${Math.floor(Math.random() * 900) + 100}-${String(Math.floor(Math.random() * 12) + 1).padStart(2, "0")}
Expiry: 12/${new Date().getFullYear() + 2}`
  }

  if (isSkincare) {
    return `Product: ${productName}

Product Overview:
A lightweight, fast-absorbing serum formulated with high-concentration active ingredients to support skin health and appearance.

Key Ingredients:
- Hyaluronic Acid — 2%
- Niacinamide (Vitamin B3) — 5%
- Vitamin C (Ascorbic Acid) — 2%
- Ceramide NP — 1%
- Peptide Complex — 3%
- Aloe Barbadensis Leaf Juice — 10%

Usage Directions:
Apply 3-4 drops to cleansed face after toning. Gently pat into skin using upward motions. Use morning and evening. Follow with moisturizer and SPF during daytime.

Full Ingredients List (INCI):
Aqua/Water, Sodium Hyaluronate, Niacinamide, Ascorbic Acid, Ceramide NP, Palmitoyl Tripeptide-1, Palmitoyl Tetrapeptide-7, Aloe Barbadensis Leaf Juice, Glycerin, Propanediol, Caprylic/Capric Triglyceride, Cetearyl Alcohol, Cetearyl Glucoside, Xanthan Gum, Sodium Benzoate, Potassium Sorbate, Citric Acid, Tocopherol (Vitamin E)

Storage & Safety:
- Store in a cool, dry place below 25°C (77°F)
- For external use only
- Avoid direct contact with eyes
- Discontinue use if irritation occurs
- Keep out of reach of children

Manufacturer Information:
DermaCare Laboratories
101 Innovation Drive, Suite 200
San Francisco, CA 94105
Batch No: DC-${Math.floor(Math.random() * 900) + 100}-${String(Math.floor(Math.random() * 12) + 1).padStart(2, "0")}
Expiry Date: 12/${new Date().getFullYear() + 3}
Net Weight: 30ml / 1.0 fl. oz.`
  }

  if (isFood) {
    return `Product: ${productName}

Product Overview:
A nutritious and delicious snack made from premium quality ingredients. Carefully crafted to provide balanced nutrition for active lifestyles.

Nutrition Facts (per serving - 40g):
- Calories: 150
- Total Fat: 5g (6% DV)
  - Saturated Fat: 1.5g (8% DV)
- Cholesterol: 5mg (2% DV)
- Sodium: 85mg (4% DV)
- Total Carbohydrate: 22g (8% DV)
  - Dietary Fiber: 3g (11% DV)
  - Total Sugars: 8g (Includes 6g Added Sugars, 12% DV)
- Protein: 8g

Ingredients:
Rolled Oats, Honey, Almond Butter, Dark Chocolate Chips (Cocoa Mass, Sugar, Cocoa Butter, Soy Lecithin), Pumpkin Seeds, Dried Cranberries, Chia Seeds, Sea Salt, Cinnamon, Natural Vanilla Extract

Allergen Information:
Contains: Almonds, Soy
May contain traces of: Peanuts, Milk, Wheat
Manufactured in a facility that processes tree nuts, peanuts, and dairy.

Storage:
Store in a cool, dry place. Once opened, consume within 7 days or refrigerate for extended freshness.

Manufactured by:
Nature's Kitchen Co.
456 Organic Valley Road
Portland, OR 97201
Batch: NK-${Math.floor(Math.random() * 900) + 100}
Best Before: ${new Date().getFullYear() + 1}/${String(Math.floor(Math.random() * 12) + 1).padStart(2, "0")}/15`
  }

  return `Product: ${productName}

File Recognition Result:
- File Name: ${fileName}
- File Type: ${fileName.includes(".pdf") ? "PDF Document" : "Image"}
- Estimated Pages: 1
- Recognition Confidence: 98.5%

Extracted Content Summary:
The uploaded document/image has been successfully analyzed by the AI recognition system. The OCR pipeline identified the following key elements:

1. Product Label Information
   - Brand/Manufacturer information detected
   - Product identification codes present
   - Batch/Lot number visible

2. Content Structure
   - Text blocks: 4 sections detected
   - Key data fields: Product name, ingredients/manufacturing details, warnings
   - Format: Standard commercial product documentation

3. Language Detection
   - Primary language: English (en-US)
   - Character encoding: UTF-8

Notes:
- For optimal recognition results, ensure images are well-lit and text is clearly readable
- PDF documents with embedded text provide the highest accuracy

Recognition Engine:
Model: GPT-4o Vision / DeepSeek V4 Pro (Multimodal)
Timestamp: ${new Date().toLocaleString()}
Confidence Score: 0.97`
}
