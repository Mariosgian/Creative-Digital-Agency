// Rebuild after adding new Tailwind classes (run in the site folder):
//   npx tailwindcss@3.4.17 -c assets/tailwind.config.js -o assets/tailwind.css --minify
const cfgs=[{
            darkMode: 'class',
            theme: {
                extend: {
                    colors: {
                        primary: '#00f5ff',
                        secondary: '#6e00ff',
                        accent: '#ff00ff',
                    },
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                    },
                    animation: {
                        'gradient-x': 'gradient-x 8s ease infinite',
                        'float': 'float 6s ease-in-out infinite',
                    },
                    keyframes: {
                        'gradient-x': {
                            '0%, 100%': {
                                'background-size':'200% 200%',
                                'background-position': 'left center'
                            },
                            '50%': {
                                'background-size':'200% 200%',
                                'background-position': 'right center'
                            }
                        },
                        'float': {
                            '0%, 100%': { transform: 'translateY(0px)' },
                            '50%': { transform: 'translateY(-20px)' }
                        }
                    }
                }
            }
        }];
function merge(a,b){for(const k in b){if(b[k]&&typeof b[k]==="object"&&!Array.isArray(b[k])){a[k]=merge(a[k]||{},b[k])}else a[k]=b[k]}return a}
module.exports=cfgs.reduce(merge,{});
module.exports.content=["./*.html","./*/*.html","./js/**/*.js","./*.js"];
