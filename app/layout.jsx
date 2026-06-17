import './globals.css';

export const metadata = {
    title: 'Zorvix — We build stunning frontends for you',
    description: 'Zorvix is a dedicated frontend engineering studio specializing in high-performance web experiences, animations, and design systems.',
    icons: {
        icon: 'https://cdn.prod.website-files.com/683703490bc01e1b8c052e06/68381362603d6402ee03c00e_favicon.png',
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body>{children}</body>
        </html>
    );
}
