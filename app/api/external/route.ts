import { NextResponse } from "next/server";

// Maneja peticiones GET (Ej: Obtener una lista de usuarios)
export async function GET() {
  const usuarios = [
    { id: 1, nombre: "Ana" },
    { id: 2, nombre: "Carlos" },
  ];

  return NextResponse.json(usuarios);
}

// Maneja peticiones POST (Ej: Crear un nuevo usuario)
export async function POST(request: Request) {
  try {
    const data = await request.json(); // Lee el cuerpo de la petición (JSON)
    console.log("Datos recibidos:", data);

    // Aquí conectarías tu servicio backend o base de datos
    // Ej: const nuevoUsuario = await miServicio.crear(data);

    return NextResponse.json(
      {
        mensaje: "Usuario creado con éxito",
        usuario: data,
      },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Formato JSON inválido" },
      { status: 400 },
    );
  }
}
