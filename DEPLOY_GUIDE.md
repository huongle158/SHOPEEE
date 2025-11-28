# 🚀 Hướng dẫn Deploy lên Netlify (MIỄN PHÍ)

## Cách 1: Drag & Drop (5 phút)

1. Vào https://netlify.com
2. Đăng ký/Đăng nhập (dùng email hoặc GitHub)
3. Click "Add new site" → "Deploy manually"
4. Kéo thả folder `basic` vào
5. Đợi 10 giây → DONE! ✅

Link của bạn: `https://random-name-123.netlify.app`

## Cách 2: Qua GitHub (tự động update)

1. Push code lên GitHub
2. Vào Netlify → "Import from Git"
3. Chọn repo
4. Deploy settings:
   - Build command: (để trống)
   - Publish directory: `basic`
5. Click "Deploy"

Mỗi lần push code mới → tự động deploy!

## Đổi tên domain

Vào Site settings → Change site name → đổi thành tên dễ nhớ
VD: `shopee-affiliate-tool.netlify.app`

## Custom Domain (nếu có)

Settings → Domain management → Add custom domain
VD: `tool.yourdomain.com`

---

## 🎯 Link deploy nhanh khác:

- **Vercel**: https://vercel.com (deploy trong 1 phút)
- **GitHub Pages**: https://pages.github.com (cần push code lên GitHub)
- **Cloudflare Pages**: https://pages.cloudflare.com (nhanh, CDN toàn cầu)

---

## ⚡ Lưu ý:

- File HTML/CSS/JS thuần → deploy trực tiếp, không cần build
- Miễn phí mãi mãi
- HTTPS tự động
- CDN toàn cầu → load nhanh
