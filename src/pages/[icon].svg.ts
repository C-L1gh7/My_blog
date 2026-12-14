import logo from '../assets/logo.svg?raw';

// Both established URLs serve the same SVG in development and static builds.
export function getStaticPaths() {
    return ['logo', 'favicon'].map(icon => ({ params: { icon } }));
}

export function GET() {
    return new Response(logo, { headers: { 'Content-Type': 'image/svg+xml' } });
}
