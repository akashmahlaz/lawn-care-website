# React-to-PDF Integration Guide

## 📦 Installation
```bash
bun add @banzai-inc/react-to-pdf
```

## 🚀 How to Use

### 1. **Two PDF Generation Methods**
- **Server PDF**: Uses Puppeteer on the server (better quality, needs serverless setup)
- **Client PDF**: Uses react-to-pdf in browser (lighter, works everywhere)

### 2. **Method Selection**
Toggle between methods using the buttons in the invoice view:
- `Server PDF` - Uses your existing Puppeteer setup
- `Client PDF` - Uses the new react-to-pdf package

### 3. **Features**
- **Automatic Fallback**: If client method fails, automatically tries server method
- **Consistent Styling**: Both methods produce similar-looking PDFs
- **Mobile Friendly**: Client method works great on mobile devices
- **No Server Dependencies**: Client method doesn't need Vercel configuration

## 🔧 Technical Details

### Client-Side Generation (@banzai-inc/react-to-pdf)
- ✅ **Pros**: Works anywhere, no server setup needed, faster for simple PDFs
- ⚠️ **Cons**: Limited styling options, dependent on browser capabilities

### Server-Side Generation (Puppeteer)
- ✅ **Pros**: Full control, consistent output, advanced features
- ⚠️ **Cons**: Needs serverless configuration, can timeout on complex PDFs

## 🎯 Best Practices

1. **Use Client Method First**: Try client-side generation for most cases
2. **Server Fallback**: Falls back to server method if client fails
3. **Testing**: Test both methods in your environment
4. **Mobile**: Client method works better on mobile devices

## 📱 Mobile Support

The client-side method is particularly good for mobile devices where server PDF generation might be slower or fail due to network issues.

## 🐛 Troubleshooting

If PDF generation fails:
1. Check browser console for errors
2. Try switching between Server/Client methods
3. Client method should work in most browsers
4. Server method needs proper Vercel configuration

## 🔄 Migration

You can gradually migrate from Puppeteer to react-to-pdf:
1. Start with client method as primary
2. Keep server method as fallback
3. Monitor success rates
4. Eventually remove server method if client works well