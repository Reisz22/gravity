const lucide = require('lucide-react');
const keys = Object.keys(lucide);
const missing = [];
const usedIcons = [
  'Menu', 'X', 'Code', 'Instagram', 'Linkedin', 'Mail', 'MapPin', 'Phone',
  'ArrowRight', 'CheckCircle', 'Rocket', 'Users', 'Lightbulb',
  'Globe', 'LayoutDashboard', 'Smartphone', 'Building2', 'MonitorCog', 'GraduationCap',
  'ShieldCheck', 'Zap', 'HeartHandshake', 'Laptop', 'Clock', 'Headset',
  'ArrowUpRight', 'Star', 'ChevronDown', 'MessageCircle'
];

usedIcons.forEach(icon => {
  if (!keys.includes(icon)) {
    missing.push(icon);
  }
});

console.log("Missing icons:", missing.join(", "));
