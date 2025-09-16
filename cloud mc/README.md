# CloudMC Admin (Express + EJS + Sessions + Socket.IO)

Admin login password (change here and in code comments):
- "jassi is hammad"

Local DB file:
- db.json at project root

Run commands:
1) Install
```
npm install
```
2) Start dev
```
npm run dev
```
3) Start prod
```
npm start
```

Deployment (Node hosts only: Render/Heroku/Railway):
- Create a new web service, set Start command to `npm start`.
- Set Node version to 18+.
- Add persistent storage or mount for `db.json` if host supports it.

Note: Netlify cannot host this Node server. For static site on Netlify + admin, deploy server separately (Render/Heroku/Railway) and point DNS/subdomain.

Heroku example:
```
heroku create cloudmc-admin
heroku buildpacks:add heroku/nodejs
git add . && git commit -m "Deploy admin"
git push heroku main
heroku open
```

Render example:
- New Web Service → Connect repo → Build: `npm install` → Start: `npm start`.
- Set Region, then Deploy.
# CloudMC Store - Minecraft Server Store Website

A modern, responsive Minecraft server store website built with HTML, CSS (Tailwind), and JavaScript. Features a dark theme with left-hand vertical navigation, comprehensive admin panel, and mobile-responsive design.

## 🚀 Features

### Frontend
- **Dark Clean Theme** with left-hand vertical navigation bar
- **Responsive Design** - Works perfectly on desktop and mobile devices
- **Google Authentication** placeholder (ready for Firebase integration)
- **Multiple Pages**:
  - Home page with "What's New" and Featured Packages sections
  - Ranks page with pricing and Buy Now buttons
  - Coins page with conversion rate explanation
  - Buy page with Discord contact and ticket generation
  - Admin panel for content management

### Backend Features
- **Manual Payment System** - Users contact owner via Discord
- **Auto-generated Ticket Numbers** for purchase tracking
- **Admin Panel** - Manage featured packages, ranks, and coin information
- **Data Persistence** - Changes saved to localStorage

### Store Content
- **Ranks System**:
  - Warrior = ₹30
  - Champion = ₹70
  - Titan = ₹180
  - King = ₹350 + 1,000 coins
  - Legend = ₹450 + 2,500 coins

- **Coins System**: 100 Coins = ₹10 Indian Rupees
- **Featured Packages** with discount displays
- **Current Discounts** section with special offers

## 📁 Project Structure

```
cloudmc-store/
│── index.html        # Homepage (left navbar + what's new + featured)
│── ranks.html        # Ranks page
│── coins.html        # Coins system page
│── buy.html          # Page when clicking Buy Now (Discord ID + ticket no)
│── admin.html        # Admin panel (manual control)
│── style.css         # Extra CSS (on top of Tailwind)
│── script.js         # Handles Buy Now ticket no + other logic
│── data.js           # Data management and persistence
│── README.md         # This documentation
│── /assets           # Logo, icons, future images
```

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Custom styles and animations
- **Tailwind CSS** - Utility-first CSS framework
- **JavaScript (ES6+)** - Interactive functionality
- **LocalStorage** - Data persistence

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (optional, for development)

### Installation

1. **Clone or download** the project files
2. **Open** `index.html` in your web browser
3. **For development**, use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```

### Accessing the Admin Panel

Navigate to `/admin.html` in your browser to access the admin panel. No login required - it's a static page for content management.

## 📱 Mobile Responsiveness

The website is fully responsive and includes:
- **Mobile-first design** approach
- **Hamburger menu** for mobile navigation
- **Touch-friendly** buttons and interactions
- **Optimized layouts** for different screen sizes
- **Smooth animations** and transitions

## 🎨 Customization

### Colors and Theme
The website uses a dark theme with customizable colors. Main color scheme:
- Background: `#111827` (gray-900)
- Cards: `#1f2937` (gray-800)
- Accent: Various colors for different sections

### Adding New Content
1. **Featured Packages**: Use the admin panel to add/edit packages
2. **Ranks**: Modify the ranks in `data.js` or through admin panel
3. **Coins**: Update coin packages in the admin panel
4. **Discounts**: Add new discount offers in the admin panel

## 🔧 Admin Panel Features

The admin panel (`/admin.html`) allows you to:
- **Manage Featured Packages** - Add, edit, remove packages
- **Edit Ranks** - Modify rank information and pricing
- **Update Coins System** - Change conversion rates and packages
- **Auto-save** - Changes are automatically saved to localStorage
- **Data Persistence** - All changes persist between sessions

## 💳 Payment System

Currently uses a manual payment system:
1. User clicks "Buy Now" on any item
2. System generates a unique ticket number
3. User contacts owner via Discord (CloudMC#1234)
4. Owner processes payment manually
5. User receives their purchase

## 🔮 Future Enhancements

- **Firebase Integration** for Google Authentication
- **Real Payment Gateway** integration
- **User Accounts** and purchase history
- **Inventory Management** system
- **Email Notifications** for purchases
- **Analytics Dashboard** for sales tracking

## 🐛 Troubleshooting

### Common Issues

1. **Admin panel not saving changes**
   - Check browser console for errors
   - Ensure localStorage is enabled
   - Try refreshing the page

2. **Mobile menu not working**
   - Ensure JavaScript is enabled
   - Check for console errors
   - Try clearing browser cache

3. **Styles not loading**
   - Check internet connection (Tailwind CDN)
   - Verify `style.css` file exists
   - Check browser developer tools for 404 errors

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For support or questions:
- **Discord**: CloudMC#1234
- **Email**: [Your email here]
- **Issues**: Use GitHub issues for bug reports

## 🎯 Roadmap

- [ ] Firebase Authentication integration
- [ ] Real payment processing
- [ ] User dashboard
- [ ] Purchase history
- [ ] Email notifications
- [ ] Advanced analytics
- [ ] Multi-language support
- [ ] Dark/Light theme toggle

---

**CloudMC Store** - Built with ❤️ for the Minecraft community
