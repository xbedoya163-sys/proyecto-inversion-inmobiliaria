import { useState } from "react";
import "./App.css";

// Estilos de los inputs del formulario
const inputStyle = {
  width: "100%",
  padding: "10px 12px",
  marginTop: "5px",
  borderRadius: "6px",
  border: "1px solid #2a476c",
  backgroundColor: "#0b131e",
  color: "#ffffff",
  outline: "none",
  boxSizing: "border-box",
};

// Arreglo de tarjetas ampliado con detalles para el Modal
const proyectosInversion = [
  {
    id: 1,
    titulo: "Proyectos Inmobiliarios y Casas",
    categoria: "Bienes Raíces Residenciales ",
    imagen: "/lcajpg.jpg",
    descripcion:
      "Inversión de alto rendimiento en desarrollo de viviendas residenciales, condominios y desarrollo urbano.",
    retorno: "15% - 22% Anual Estimado",
    plazo: "12 a 24 Meses",
    garantia: "Respaldo Inmobiliario y Titulación Directa",
  },
  {
    id: 2,
    titulo: "Desarrollo de Obras e Infraestructura",
    categoria: "Ingeniería & Megaproyectos",
    imagen: "/cons.jpg",
    descripcion:
      "Financiamiento participativo en grandes obras civiles, infraestructura pública y proyectos industriales.",
    retorno: "18% - 25% Anual Estimado",
    plazo: "18 a 36 Meses",
    garantia: "Contratos de Ejecución y Aval Bancario",
  },
  {
    id: 3,
    titulo: "Inversión Sector Ganadero",
    categoria: "Agroindustria Ganadera",
    imagen: "/gan.jpg",
    descripcion:
      "Modelos de ceba y cría intensiva con gestión profesional de hato y bioseguridad garantizada.",
    retorno: "14% - 20% Anual Estimado",
    plazo: "12 a 18 Meses",
    garantia: "Seguro Pecuario y Registro de Propiedad de Cabezas",
  },
  {
    id: 4,
    titulo: "Inversión en Oro y Metales",
    categoria: "Oro & Valores",
    imagen: "/oro.jpg",
    descripcion:
      "Resguardo de patrimonio en activos tangibles con alta liquidez y protección contra la inflación.",
    retorno: "10% - 16% Anual Estimado",
    plazo: "6 a 12 Meses",
    garantia: "Resguardo en Bóvedas de Alta Seguridad",
  },
];

function App() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    montoInversion: "$10,000 - $50,000 USD",
    tipoProyecto: "Mega Proyectos Inmobiliarios y Obras Civiles",
    mensaje: "",
  });
  const [mensajeEstado, setMensajeEstado] = useState("");

  // Estado para el proyecto seleccionado en el MODAL
  const [proyectoSeleccionado, setProyectoSeleccionado] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensajeEstado("Enviando solicitud...");

    const datosParaEnviar = {
      nombre: formData.nombre,
      email: formData.email,
      telefono: formData.telefono,
      perfil: "Inversionista",
      mensaje: `[Monto: ${formData.montoInversion}] | [Proyecto: ${formData.tipoProyecto}] | Detalle: ${formData.mensaje}`,
    };

    try {
      // URL apuntando a la API alojada en Render
      const response = await fetch(
        "https://proyecto-inversion-inmobiliaria.onrender.com/api/prospectos",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(datosParaEnviar),
        },
      );

      if (response.ok) {
        setMensajeEstado(
          "¡Registro exitoso! Un asesor de inversiones te contactará.",
        );
        setFormData({
          nombre: "",
          email: "",
          telefono: "",
          montoInversion: "$10,000 - $50,000 USD",
          tipoProyecto: "Mega Proyectos Inmobiliarios y Obras Civiles",
          mensaje: "",
        });
      } else {
        setMensajeEstado("Ocurrió un error al enviar la información.");
      }
    } catch (error) {
      console.error(error);
      setMensajeEstado("Error de conexión con el backend.");
    }
  };

  // Función para abrir WhatsApp Directo
  const abrirWhatsAppDirecto = (mensajePersonalizado = "") => {
    const numero = "573044130021";
    const texto = encodeURIComponent(
      mensajePersonalizado ||
        "Hola, quiero recibir asesoría personalizada sobre oportunidades de inversión de capital.",
    );
    window.open(
      `https://api.whatsapp.com/send?phone=${numero}&text=${texto}`,
      "_blank",
    );
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        backgroundImage: `linear-gradient(rgba(7, 13, 20, 0.75), rgba(7, 13, 20, 0.85)), url('https://images.unsplash.com/photo-1580519542036-c47de6196ba5?auto=format&fit=crop&w=1920&q=80')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        color: "#ffffff",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        paddingBottom: "80px",
        position: "relative",
      }}
    >
      {/* HEADER / BANNER */}
      <div
        style={{
          background: "linear-gradient(180deg, #0f1e2e 0%, #0b131e 100%)",
          padding: "50px 20px 30px",
          textAlign: "center",
          borderBottom: "2px solid #d4af37",
        }}
      >
        <h1
          style={{
            fontSize: "2.5rem",
            fontWeight: "900",
            letterSpacing: "2px",
            color: "#ffffff",
            marginBottom: "10px",
            textTransform: "uppercase",
          }}
        >
          INVERSIÓN DE CAPITAL
        </h1>
        <h3
          style={{
            fontSize: "1.4rem",
            color: "#d4af37",
            fontWeight: "bold",
            maxWidth: "800px",
            margin: "0 auto 15px",
          }}
        >
          OPORTUNIDAD DE SOCIOS PARA MEGA PROYECTOS INMOBILIARIOS Y OBRAS
          CIVILES
        </h3>
        <p style={{ color: "#b0c4de", fontSize: "1rem", letterSpacing: "1px" }}>
          Alianzas Estratégicas | Inclusión Segura | Ejecución de Obras
        </p>
      </div>

      {/* SECCIÓN DE TARJETAS DE PORTAFOLIO */}
      <div
        style={{ maxWidth: "1000px", margin: "40px auto 0", padding: "0 20px" }}
      >
        <h2
          style={{
            textAlign: "center",
            color: "#d4af37",
            marginBottom: "10px",
          }}
        >
          Nuestros Portafolios de Inversión
        </h2>
        <p
          style={{
            textAlign: "center",
            color: "#b0c4de",
            marginBottom: "30px",
            fontSize: "0.95rem",
          }}
        >
          👆 Haz clic en cualquier portafolio para ver más detalles y
          rentabilidades
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "20px",
            marginBottom: "50px",
          }}
        >
          {proyectosInversion.map((proyecto) => (
            <div
              key={proyecto.id}
              onClick={() => setProyectoSeleccionado(proyecto)}
              style={{
                backgroundColor: "#132235",
                borderRadius: "12px",
                overflow: "hidden",
                border: "1px solid #1e3552",
                boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
                cursor: "pointer",
                transition: "transform 0.2s ease, border-color 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.borderColor = "#d4af37";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = "#1e3552";
              }}
            >
              <img
                src={proyecto.imagen}
                alt={proyecto.titulo}
                style={{ width: "100%", height: "160px", objectFit: "cover" }}
                onError={(e) => {
                  e.target.src =
                    "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&w=800&q=80";
                }}
              />
              <div style={{ padding: "15px" }}>
                <small
                  style={{
                    color: "#d4af37",
                    fontWeight: "bold",
                    textTransform: "uppercase",
                  }}
                >
                  {proyecto.categoria}
                </small>
                <h4
                  style={{
                    margin: "8px 0 10px 0",
                    fontSize: "1.05rem",
                    color: "#ffffff",
                  }}
                >
                  {proyecto.titulo}
                </h4>
                <span
                  style={{
                    color: "#25D366",
                    fontSize: "0.85rem",
                    fontWeight: "bold",
                  }}
                >
                  🔍 Ver detalles →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CONTENIDO PRINCIPAL: INFO + FORMULARIO */}
      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          padding: "0 20px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "30px",
          alignItems: "start",
        }}
      >
        {/* TARJETA INFORMATIVA */}
        <div
          style={{
            backgroundColor: "#132235",
            borderRadius: "15px",
            overflow: "hidden",
            border: "1px solid #1e3552",
            boxShadow: "0 8px 25px rgba(0,0,0,0.5)",
          }}
        >
          <img
            src="/cons.jpg"
            onError={(e) => {
              e.target.src =
                "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&w=800&q=80";
            }}
            alt="Mega Proyectos"
            style={{ width: "100%", height: "220px", objectFit: "cover" }}
          />
          <div style={{ padding: "25px" }}>
            <h4
              style={{
                color: "#d4af37",
                fontSize: "1.2rem",
                marginBottom: "15px",
              }}
            >
              Conectamos Capital e Innovación
            </h4>
            <p
              style={{
                color: "#d1d5db",
                lineHeight: "1.6",
                fontSize: "0.95rem",
              }}
            >
              Conectamos capital financiero con las mejores oportunidades de
              desarrollo inmobiliario, arquitectos, ingenieros civiles y
              empresas constructoras.
            </p>

            <div
              style={{
                marginTop: "20px",
                borderTop: "1px solid #1e3552",
                paddingTop: "15px",
              }}
            >
              <p
                onClick={() => abrirWhatsAppDirecto()}
                style={{
                  color: "#25D366",
                  fontWeight: "bold",
                  fontSize: "1.1rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  cursor: "pointer",
                }}
              >
                💬 Contactar vía WhatsApp: +57 304 413 0021
              </p>
            </div>
          </div>
        </div>

        {/* FORMULARIO DE CAPTACIÓN */}
        <div
          style={{
            backgroundColor: "#132235",
            padding: "30px",
            borderRadius: "15px",
            border: "1px solid #d4af37",
            boxShadow: "0 8px 25px rgba(212,175,55,0.15)",
          }}
        >
          <h3
            style={{
              color: "#ffffff",
              marginBottom: "20px",
              textAlign: "center",
              fontSize: "1.3rem",
            }}
          >
            Regístrate como Socio / Inversionista
          </h3>

          <form
            onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", gap: "15px" }}
          >
            <div>
              <label
                style={{
                  fontSize: "0.85rem",
                  color: "#d1d5db",
                  fontWeight: "bold",
                }}
              >
                Nombre Completo
              </label>
              <input
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                required
                placeholder="Ej. Carlos Mendoza"
                style={inputStyle}
              />
            </div>

            <div>
              <label
                style={{
                  fontSize: "0.85rem",
                  color: "#d1d5db",
                  fontWeight: "bold",
                }}
              >
                Correo Electrónico
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="correo@ejemplo.com"
                style={inputStyle}
              />
            </div>

            <div>
              <label
                style={{
                  fontSize: "0.85rem",
                  color: "#d1d5db",
                  fontWeight: "bold",
                }}
              >
                Teléfono / WhatsApp
              </label>
              <input
                type="tel"
                name="telefono"
                value={formData.telefono}
                onChange={handleChange}
                required
                placeholder="+57 300 000 0000"
                style={inputStyle}
              />
            </div>

            <div>
              <label
                style={{
                  fontSize: "0.85rem",
                  color: "#d1d5db",
                  fontWeight: "bold",
                }}
              >
                Monto Estimado a Invertir
              </label>
              <select
                name="montoInversion"
                value={formData.montoInversion}
                onChange={handleChange}
                style={inputStyle}
              >
                <option value="$10,000 - $50,000 USD">
                  $10,000 - $50,000 USD
                </option>
                <option value="$50,000 - $200,000 USD">
                  $50,000 - $200,000 USD
                </option>
                <option value="Más de $200,000 USD">Más de $200,000 USD</option>
              </select>
            </div>

            <div>
              <label
                style={{
                  fontSize: "0.85rem",
                  color: "#d1d5db",
                  fontWeight: "bold",
                }}
              >
                Mensaje o Consulta
              </label>
              <textarea
                name="mensaje"
                value={formData.mensaje}
                onChange={handleChange}
                rows="3"
                placeholder="¿En qué tipo de proyecto estás interesado?"
                style={inputStyle}
              />
            </div>

            <button
              type="submit"
              style={{
                backgroundColor: "#d4af37",
                color: "#0b131e",
                padding: "14px",
                border: "none",
                borderRadius: "8px",
                fontWeight: "bold",
                fontSize: "1rem",
                cursor: "pointer",
                marginTop: "10px",
                transition: "0.3s",
              }}
            >
              SOLICITAR INFORMACIÓN DE INVERSIÓN
            </button>
          </form>

          {mensajeEstado && (
            <p
              style={{
                marginTop: "15px",
                padding: "10px",
                borderRadius: "5px",
                backgroundColor: "#1e3552",
                color: "#25D366",
                textAlign: "center",
                fontWeight: "bold",
              }}
            >
              {mensajeEstado}
            </p>
          )}
        </div>
      </div>

      {/* MODAL / VENTANA EMERGENTE DE DETALLES DEL PORTAFOLIO */}
      {proyectoSeleccionado && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.85)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 2000,
            padding: "20px",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              backgroundColor: "#132235",
              border: "1px solid #d4af37",
              borderRadius: "15px",
              maxWidth: "550px",
              width: "100%",
              overflow: "hidden",
              boxShadow: "0 10px 30px rgba(0,0,0,0.9)",
              position: "relative",
            }}
          >
            <button
              onClick={() => setProyectoSeleccionado(null)}
              style={{
                position: "absolute",
                top: "15px",
                right: "15px",
                background: "rgba(0,0,0,0.6)",
                border: "none",
                color: "#fff",
                fontSize: "1.2rem",
                borderRadius: "50%",
                width: "35px",
                height: "35px",
                cursor: "pointer",
              }}
            >
              ✕
            </button>

            <img
              src={proyectoSeleccionado.imagen}
              alt={proyectoSeleccionado.titulo}
              style={{ width: "100%", height: "220px", objectFit: "cover" }}
            />

            <div style={{ padding: "25px" }}>
              <span
                style={{
                  color: "#d4af37",
                  fontSize: "0.85rem",
                  fontWeight: "bold",
                  textTransform: "uppercase",
                }}
              >
                {proyectoSeleccionado.categoria}
              </span>
              <h3 style={{ color: "#fff", margin: "5px 0 15px 0" }}>
                {proyectoSeleccionado.titulo}
              </h3>
              <p
                style={{
                  color: "#d1d5db",
                  lineHeight: "1.5",
                  fontSize: "0.95rem",
                }}
              >
                {proyectoSeleccionado.descripcion}
              </p>

              <div
                style={{
                  backgroundColor: "#0b131e",
                  padding: "15px",
                  borderRadius: "8px",
                  margin: "20px 0",
                  border: "1px solid #1e3552",
                }}
              >
                <p
                  style={{
                    margin: "5px 0",
                    color: "#25D366",
                    fontWeight: "bold",
                  }}
                >
                  📈 Retorno Estimado: {proyectoSeleccionado.retorno}
                </p>
                <p style={{ margin: "5px 0", color: "#b0c4de" }}>
                  ⏳ Plazo de Proyecto: {proyectoSeleccionado.plazo}
                </p>
                <p style={{ margin: "5px 0", color: "#d4af37" }}>
                  🛡️ Garantía: {proyectoSeleccionado.garantia}
                </p>
              </div>

              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  onClick={() =>
                    abrirWhatsAppDirecto(
                      `Hola, quiero más información detallada sobre el portafolio de ${proyectoSeleccionado.titulo}.`,
                    )
                  }
                  style={{
                    flex: 1,
                    backgroundColor: "#25D366",
                    color: "#fff",
                    padding: "12px",
                    border: "none",
                    borderRadius: "8px",
                    fontWeight: "bold",
                    cursor: "pointer",
                  }}
                >
                  💬 Invertir vía WhatsApp
                </button>

                <button
                  onClick={() => setProyectoSeleccionado(null)}
                  style={{
                    backgroundColor: "transparent",
                    color: "#ccc",
                    padding: "12px 20px",
                    border: "1px solid #444",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* BOTÓN FLOTANTE DIRECTO A WHATSAPP */}
      <button
        onClick={() => abrirWhatsAppDirecto()}
        style={{
          position: "fixed",
          bottom: "25px",
          right: "25px",
          backgroundColor: "#25D366",
          color: "#ffffff",
          border: "none",
          borderRadius: "50px",
          padding: "14px 24px",
          fontSize: "1rem",
          fontWeight: "bold",
          cursor: "pointer",
          boxShadow: "0 4px 20px rgba(37, 211, 102, 0.5)",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          zIndex: 999,
          transition: "transform 0.2s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        <span style={{ fontSize: "1.5rem" }}>💬</span>
        <span>Chatea con nosotros en WhatsApp</span>
      </button>
    </div>
  );
}

export default App;
