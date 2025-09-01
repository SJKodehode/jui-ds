export const metadata = { title: "UI Playground" };
import "@you/ui/styles.css"; // your library CSS
import "swiper/css";         // needed if you use Carousel

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
