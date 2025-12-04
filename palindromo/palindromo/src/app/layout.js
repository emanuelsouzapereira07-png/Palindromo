
import "./globals.css";
export const metadata = {
  title: "Palíndromo",
  description: "Exercício de palíndromo",
};


export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <div className="container">
          {children}
        </div>
      </body>
    </html>
  );
}
