/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "!./app/icpc_landing/node_modules/**",
    "!./app/icpc_landing/.next/**",
  ],
  theme: {
  	extend: {
  		colors: {
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			legend: '#6d3bbe',
  			ink: '#0B1220',
  			paper: '#F6F7FB',
  			'contest-blue': {
  				DEFAULT: '#1E4FD8',
  				dark: '#1740B0',
  			},
  			'icpc-red': {
  				DEFAULT: '#D6252C',
  				dark: '#AE1D23',
  			},
  			'icpc-yellow': {
  				DEFAULT: '#F4B72E',
  				dark: '#C9931A',
  			},
  			brass: {
  				DEFAULT: '#96661C',
  				light: '#B8842B',
  			},
  			scoreboard: '#0D1B3E',
  			hairline: '#E3E6ED',
  			maroon: {
  				DEFAULT: '#6e1423',
  				dark: '#4e0b16',
  			},
  			brick: {
  				DEFAULT: '#b72b1d',
  				dark: '#972216',
  			},
  			'burnt-orange': '#c64b2e',
  			gold: {
  				DEFAULT: '#d6a75c',
  				muted: '#e6cba0',
  			},
  			cream: {
  				DEFAULT: '#f5efe6',
  				dark: '#eae0d0',
  			},
  			brown: {
  				DEFAULT: '#493023',
  				muted: '#6c5040',
  			},
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		},
  		animation: {
  			'infinite-scroll-y': 'infinite-scroll-y 25s linear infinite',
  			'infinite-scroll-x': 'infinite-scroll-x 25s linear infinite',
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out'
  		},
  		keyframes: {
  			'infinite-scroll-y': {
  				from: {
  					transform: 'translateY(0)'
  				},
  				to: {
  					transform: 'translateY(-164%)'
  				}
  			},
  			'infinite-scroll-x': {
  				from: {
  					transform: 'translateX(0)'
  				},
  				to: {
  					transform: 'translateX(-50%)'
  				}
  			},
  			'accordion-down': {
  				from: {
  					height: '0'
  				},
  				to: {
  					height: 'var(--radix-accordion-content-height)'
  				}
  			},
  			'accordion-up': {
  				from: {
  					height: 'var(--radix-accordion-content-height)'
  				},
  				to: {
  					height: '0'
  				}
  			}
  		},
  		backgroundImage: {
  			'dotted-gradient-line': 'linear-gradient(to right, #f1f1f1 10%, rgba(255, 255, 255, 0) 0%)'
  		},
  		fontFamily: {
  			display: ['var(--font-display)', 'sans-serif'],
  			heading: ['var(--font-heading)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
  			editorial: ['var(--font-editorial)', 'ui-serif', 'Georgia', 'serif'],
  		},
  		backgroundSize: {
  			'dotted-size': '10px 1px'
  		},
  		backgroundPosition: {
  			'dotted-pos': 'top'
  		},
  		backgroundRepeat: {
  			'repeat-x': 'repeat-x'
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
};
