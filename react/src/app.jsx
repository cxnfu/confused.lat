import ProfileCard from "./components/card.jsx";

// Componente raíz: ahora muestra la tarjeta de perfil en vez de un botón suelto.
// Se conserva en pantalla un layout simple y centrado.
export default function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--background, #0f0f12)",
      }}
    >
      <ProfileCard />
    </div>
  );
}
