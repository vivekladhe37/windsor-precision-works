# Windsor Precision Works — Production Web Application

> **Live Site:** [https://www.precisionworks.ca](https://www.precisionworks.ca)

A production-grade React web application built for **Windsor Precision Works Inc.**, a CNC machining and precision manufacturing company based in Windsor, Ontario, Canada. The application serves as the company's digital presence, showcasing services, capabilities, and providing a serverless contact form powered by AWS.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [AWS Infrastructure](#aws-infrastructure)
- [Application Structure](#application-structure)
- [Pages & Features](#pages--features)
- [Contact Form Flow](#contact-form-flow)
- [Deployment](#deployment)
- [SEO & Performance](#seo--performance)
- [Local Development](#local-development)
- [Environment Variables](#environment-variables)

---

## Project Overview

This project delivers a fully responsive, multi-page business website for a local precision machining company. It features:

- Modern, Apple-inspired UI with smooth animations
- Serverless backend for contact form processing
- Custom domain with SSL via AWS Certificate Manager
- CDN distribution via AWS CloudFront
- SEO-optimized with XML sitemap and robots.txt

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6 |
| Styling | Custom CSS (component-scoped, responsive) |
| Icons | react-icons (Font Awesome) |
| Build Tool | Create React App (react-scripts 5) |
| Hosting | Netlify (static site) |
| Backend API | AWS Lambda (Python 3.x) |
| API Gateway | AWS API Gateway (HTTP API) |
| Notifications | AWS SNS (Simple Notification Service) |
| CDN | AWS CloudFront |
| SSL/TLS | AWS Certificate Manager |
| DNS | Google Domains → CloudFront |
| Storage | AWS S3 |
| IAM | AWS IAM (Lambda execution role) |

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                         CLIENT (Browser)                             │
└──────────────────────────────┬──────────────────────────────────────┘
                               │
                    HTTPS (precisionworks.ca)
                               │
                ┌──────────────▼──────────────┐
                │      Google Domains (DNS)     │
                │   CNAME → CloudFront Dist.   │
                └──────────────┬──────────────┘
                               │
                ┌──────────────▼──────────────┐
                │       AWS CloudFront         │
                │   (CDN + SSL Termination)    │
                │   Certificate Manager cert   │
                └──────────────┬──────────────┘
                               │
              ┌────────────────┼────────────────┐
              │                                 │
   ┌──────────▼──────────┐          ┌──────────▼──────────┐
   │   Netlify (Static)   │          │  AWS API Gateway     │
   │   React SPA Build    │          │  (HTTP API)          │
   │   /build output      │          │  /sendEmail endpoint │
   └──────────────────────┘          └──────────┬──────────┘
                                                 │
                                     ┌───────────▼───────────┐
                                     │    AWS Lambda          │
                                     │    (Python 3.x)        │
                                     │    lambda_handler()    │
                                     └───────────┬───────────┘
                                                 │
                                     ┌───────────▼───────────┐
                                     │      AWS SNS           │
                                     │  Topic: forward_email  │
                                     │  _from_website         │
                                     └───────────┬───────────┘
                                                 │
                                     ┌───────────▼───────────┐
                                     │   Email Notification   │
                                     │   (SNS Subscription)   │
                                     └───────────────────────┘
```

---

## AWS Infrastructure

### Services Used

1. **AWS Lambda** (`ca-central-1`)
   - Runtime: Python 3.x
   - Handles contact form submissions
   - Parses POST request body and publishes to SNS
   - Handles CORS preflight (OPTIONS) requests
   - Returns appropriate HTTP status codes with CORS headers

2. **AWS API Gateway** (HTTP API)
   - Endpoint: `https://rox0oo6f4k.execute-api.ca-central-1.amazonaws.com/sendEmail`
   - Methods: `POST` (form submission), `OPTIONS` (CORS preflight)
   - Integrated with Lambda function

3. **AWS SNS** (Simple Notification Service)
   - Topic ARN: `arn:aws:sns:ca-central-1:339712995714:forward_email_from_website`
   - Forwards form submissions as email notifications to the business owner
   - Subject line includes the submitter's name

4. **AWS CloudFront**
   - CDN distribution for the production site
   - SSL termination with custom domain certificate
   - Global edge caching for performance

5. **AWS Certificate Manager**
   - SSL/TLS certificate for `precisionworks.ca` and `www.precisionworks.ca`
   - Attached to CloudFront distribution

6. **AWS S3**
   - Static asset storage (if applicable for build artifacts)

7. **AWS IAM**
   - Lambda execution role with SNS publish permissions

### Lambda Function Logic

```python
# Handles OPTIONS (CORS preflight) and POST (form submission)
# Parses form data: cuname, coname, conumber, cuemail, cuabout
# Publishes formatted message to SNS topic
# Returns JSON response with CORS headers
```

---

## Application Structure

```
windsor-precision-works/
├── public/
│   ├── index.html          # SPA entry point
│   ├── favicon.ico         # Browser tab icon
│   ├── manifest.json       # PWA manifest
│   ├── robots.txt          # Search engine directives
│   ├── sitemap.xml         # XML sitemap for SEO
│   └── sitemap.xslt        # Sitemap stylesheet (visual rendering)
├── src/
│   ├── Components/
│   │   ├── Navbar.js       # Sticky navigation with mobile hamburger menu
│   │   ├── Home.js         # Landing page with hero video + about section
│   │   ├── Services.js     # 8 service cards (CNC, welding, QC, etc.)
│   │   ├── Capabilities.js # Equipment list + capabilities overview
│   │   ├── Industries.js   # 6 industry cards with hover effects
│   │   ├── Contact.js      # Contact form with validation
│   │   ├── Footer.js       # Shared footer component
│   │   └── Routes.js       # Route definitions (legacy/sitemap gen)
│   ├── Styles/             # Component-scoped CSS files
│   ├── Images/             # Optimized industry/service images
│   ├── Videos/             # Hero background video (CNC intro)
│   ├── App.js              # Root component with React Router
│   ├── index.js            # ReactDOM entry point
│   └── index.css           # Global styles + CSS variables
├── server.js               # Express server (legacy/development)
├── netlify.toml            # Netlify build configuration
├── package.json            # Dependencies and scripts
└── .gitignore              # Git ignore rules
```

---

## Pages & Features

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | Home | Full-screen hero video, about section, contact CTA |
| `/services` | Services | 8-card grid showcasing CNC turning, milling, prototyping, QC, etc. |
| `/capabilities` | Capabilities | Equipment inventory (CNC, tooling, welding, manual, support) |
| `/industries` | Industries | 6 industry verticals served (automotive, oil & gas, agricultural, etc.) |
| `/contact` | Contact | Form with client-side validation → AWS Lambda backend |

### Shared Components
- **Navbar** — Sticky header with responsive mobile menu (hamburger toggle)
- **Footer** — Navigation links, contact info, legal links
- **ContactSection** — Reusable "Get In Touch" section with embedded Google Maps

### UI/UX Highlights
- Apple-inspired design language (Inter font, clean whitespace, subtle animations)
- CSS `@keyframes fadeUp` animations on page load
- Hover effects on cards (translateY, scale, box-shadow transitions)
- Gold accent color (`#c8a951`) throughout the brand identity
- Fully responsive (mobile-first breakpoints at 767px, 768px, 1024px)

---

## Contact Form Flow

1. User fills out form (name, company, phone, email, requirement)
2. Client-side validation runs (required fields, email format, 10-digit phone)
3. `POST` request sent to AWS API Gateway endpoint
4. API Gateway triggers Lambda function
5. Lambda parses body, formats message, publishes to SNS topic
6. SNS delivers email notification to business owner
7. User receives success/error feedback in the UI

### Validation Rules
- Name: required
- Company: required
- Phone: required, numeric only, exactly 10 digits
- Email: required, valid format (`/\S+@\S+\.\S+/`)
- Requirement: required

---

## Deployment

### Frontend (Netlify)
- Build command: `npm run build`
- Publish directory: `build`
- Auto-deploys on git push
- Configuration in `netlify.toml`

### Backend (AWS)
- Lambda function deployed in `ca-central-1` region
- API Gateway HTTP API with `/sendEmail` route
- SNS topic subscribed to business email

### DNS & SSL
- Domain registered via Google Domains
- CNAME record pointing to CloudFront distribution
- SSL certificate provisioned via AWS Certificate Manager
- CloudFront handles HTTPS termination and caching

---

## SEO & Performance

- **XML Sitemap** at `/sitemap.xml` with all 5 pages, priorities, and lastmod dates
- **robots.txt** allows all crawlers, references sitemap URL
- **Meta tags** in `index.html` (description, viewport, theme-color)
- **Semantic HTML** structure
- **Video preload** attribute for hero section performance
- **Image optimization** with `object-fit: cover` for consistent layouts
- **CloudFront CDN** for global edge caching

---

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm start
# Opens http://localhost:3000

# Production build
npm run build
```

---

## Environment Variables

For the legacy Express server (`server.js`), create a `.env` file:

```env
EMAIL_SERVICE_PROVIDER=gmail
EMAIL_USERNAME=<your-email>
EMAIL_PASSWORD=<your-app-password>
RECIPIENT_EMAIL=<recipient-email>
```

> **Note:** The production contact form uses the serverless AWS Lambda + SNS architecture and does not rely on the Express server or these environment variables.

---

## Key Dependencies

| Package | Purpose |
|---------|---------|
| `react` / `react-dom` | UI framework |
| `react-router-dom` | Client-side routing |
| `react-icons` | Icon library (FaBars, FaTimes) |
| `react-scripts` | CRA build toolchain |
| `web-vitals` | Performance metrics |

---

## Author

Developed for **Windsor Precision Works Inc.**
6240 Hawthorne Drive, Windsor, ON N8T 1J9, Canada

---

*© 2024 Windsor Precision Works Inc. All rights reserved.*
