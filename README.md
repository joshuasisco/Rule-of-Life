# Rule of Life Builder - Everwell Church

A beautiful, interactive web application that helps church members create their personal Rule of Life - a set of spiritual practices and rhythms for intentional discipleship.

## Features

- **Explore Spiritual Practices**: Browse 9 categories of spiritual disciplines including Prayer, Scripture, Sabbath, Solitude, Fasting, Community, Generosity, Simplicity, and Hospitality
- **Drag-and-Drop Builder**: Organize practices into Daily, Weekly, Monthly, and Quarterly rhythms
- **Custom Practices**: Add your own personalized spiritual commitments
- **Beautiful Dashboard**: View your completed Rule of Life with a clean, printable design
- **Export Options**: Download as PDF, print, or share your Rule of Life
- **Mobile Responsive**: Works beautifully on all devices

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/joshuasisco/Rule-of-Life.git
cd Rule-of-Life
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` folder, ready to deploy to any static hosting service.

## Integration with Everwell Church App

This Rule of Life builder can be integrated into your church app in several ways:

1. **Embed as iframe**: Add the built app as an iframe in your existing app
2. **Direct integration**: Include the React components directly in your React-based church app
3. **Standalone page**: Host as a separate page linked from your church app

## Customization

### Branding

Update the colors in `tailwind.config.js` to match your church's branding:

```js
colors: {
  everwell: {
    // Your church colors here
  }
}
```

### Practices

Modify the suggested practices in `src/data/practices.js` to add or customize spiritual disciplines relevant to your congregation.

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **@dnd-kit** - Drag and drop functionality
- **Lucide React** - Icons
- **jsPDF & html2canvas** - PDF export

## License

MIT License - feel free to use and adapt for your church!

---

Made with love for Everwell Church
