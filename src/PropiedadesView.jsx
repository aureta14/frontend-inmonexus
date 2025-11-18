import React, { useState } from "react";
import "./Propiedades.css";

export default function PropiedadesView() {
    const [busqueda, setBusqueda] = useState("");
    const [propiedadSeleccionada, setPropiedadSeleccionada] = useState(null);

    const propiedades = [
        {
            id: 1,
            nombre: "Departamento en Providencia",
            ubicacion: "Providencia, Santiago",
            precio: "UF 6.500",
            imagen: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800",
        },
        {
            id: 2,
            nombre: "Casa en La Florida",
            ubicacion: "La Florida, Santiago",
            precio: "UF 4.200",
            imagen: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
        },
        {
            id: 3,
            nombre: "Departamento en Viña del Mar",
            ubicacion: "Viña del Mar, Valparaíso",
            precio: "UF 5.800",
            imagen: "https://d1cfu8v5n1wsm.cloudfront.net/toctoc/fotos/20250305/3742100/m_wm_2025030532597866450.jpg",
        },
        {
            id: 4,
            nombre: "Casa en Chicureo",
            ubicacion: "Chicureo, Colina",
            precio: "UF 12.000",
            imagen: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
        },
        {
            id: 5,
            nombre: "Departamento en Las Condes",
            ubicacion: "Las Condes, Santiago",
            precio: "UF 8.700",
            imagen: "https://www.lorcacorredores.cl/wp-content/uploads/2022/10/1_departamento_avenida_matta_santiago-centro.jpg",
        },
        {
            id: 6,
            nombre: "Casa en Ñuñoa",
            ubicacion: "Ñuñoa, Santiago",
            precio: "UF 6.900",
            imagen: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800",
        },
        {
            id: 7,
            nombre: "Departamento en Reñaca",
            ubicacion: "Reñaca, Viña del Mar",
            precio: "UF 7.300",
            imagen: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800",
        },
        {
            id: 8,
            nombre: "Casa en Lo Barnechea",
            ubicacion: "Lo Barnechea, Santiago",
            precio: "UF 14.500",
            imagen: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800",
        },
        {
            id: 9,
            nombre: "Departamento en Santiago Centro",
            ubicacion: "Santiago Centro",
            precio: "UF 3.500",
            imagen: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800",
        },
        {
            id: 10,
            nombre: "Casa en Peñalolén",
            ubicacion: "Peñalolén, Santiago",
            precio: "UF 5.900",
            imagen: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
        },
        {
            id: 11,
            nombre: "Departamento en La Serena",
            ubicacion: "La Serena, Coquimbo",
            precio: "UF 4.800",
            imagen: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800",
        },
        {
            id: 12,
            nombre: "Casa en San Bernardo",
            ubicacion: "San Bernardo, Santiago",
            precio: "UF 3.800",
            imagen: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/316311414.jpg?k=812802ded9148943b0880a732ae82a197f02ceebec12ac6ed2e3759b434df081&o=&hp=1",
        },
        {
            id: 13,
            nombre: "Departamento en Antofagasta",
            ubicacion: "Antofagasta, Región de Antofagasta",
            precio: "UF 5.200",
            imagen: "https://images.proppit.com/ingester/4561eac6-b3dc-3bc9-adcb-18fe02da2c44/162a10dcd805b8b1677df163c253c3e276bb9c39590a732a95474b5af6ea0ca5.03",
        },
        {
            id: 14,
            nombre: "Casa en Pucón",
            ubicacion: "Pucón, Región de la Araucanía",
            precio: "UF 9.500",
            imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSm3-ajHzl_t49r0mV6eTx0QlRqlS9m8W_URQ&s",
        },
        {
            id: 15,
            nombre: "Departamento en Concepción",
            ubicacion: "Concepción, Región del Biobío",
            precio: "UF 4.400",
            imagen: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
        },
        {
            id: 16,
            nombre: "Casa en Puerto Varas",
            ubicacion: "Puerto Varas, Región de Los Lagos",
            precio: "UF 10.800",
            imagen: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800",
        },
        {
            id: 17,
            nombre: "Departamento en Temuco",
            ubicacion: "Temuco, Región de la Araucanía",
            precio: "UF 3.900",
            imagen: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
        },
        {
            id: 18,
            nombre: "Casa en Rancagua",
            ubicacion: "Rancagua, Región de O’Higgins",
            precio: "UF 4.600",
            imagen: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800",
        },
        {
            id: 19,
            nombre: "Departamento en Puerto Montt",
            ubicacion: "Puerto Montt, Región de Los Lagos",
            precio: "UF 3.700",
            imagen: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/627870132.jpg?k=9b92d49c67cb57d6d2c2417173982f888bb96f9dbf35d5bdbd3345e75d34b7c3&o=&hp=1",
        },
        {
            id: 20,
            nombre: "Casa en Zapallar",
            ubicacion: "Zapallar, Región de Valparaíso",
            precio: "UF 15.200",
            imagen: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=800",
        },
        ];


    const propiedadesFiltradas = propiedades.filter(
        (prop) =>
        prop.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        prop.ubicacion.toLowerCase().includes(busqueda.toLowerCase())
    );

    if (propiedadSeleccionada) {
        return (
        <div className="vista-propiedades">
            <button
            className="volver-btn"
            onClick={() => setPropiedadSeleccionada(null)}
            >
            ← Volver al listado
            </button>

            <div className="detalle-propiedad">
            <img
                src={propiedadSeleccionada.imagen}
                alt={propiedadSeleccionada.nombre}
                className="detalle-imagen"
            />
            <div className="detalle-info">
                <h2>{propiedadSeleccionada.nombre}</h2>
                <p><strong>Ubicación:</strong> {propiedadSeleccionada.ubicacion}</p>
                <p><strong>Precio:</strong> {propiedadSeleccionada.precio}</p>
                <p className="detalle-descripcion">{propiedadSeleccionada.descripcion}</p>
                <button
                className="comprar-btn"
                onClick={() => alert(`Has comprado ${propiedadSeleccionada.nombre}!`)}
                >
                🏠 Comprar
                </button>
            </div>
            </div>
        </div>
        );
    }

    return (
        <div className="vista-propiedades">
        <h1 className="titulo">Listado de Propiedades</h1>

        <div className="busqueda-container">
            <input
            type="text"
            placeholder="Buscar por nombre o ubicación..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="busqueda-input"
            />
        </div>

        <div className="listado-propiedades">
            {propiedadesFiltradas.map((prop) => (
            <div
                key={prop.id}
                className="tarjeta"
                onClick={() => setPropiedadSeleccionada(prop)}
            >
                <img src={prop.imagen} alt={prop.nombre} className="tarjeta-imagen" />
                <div className="tarjeta-info">
                <h2 className="tarjeta-titulo">{prop.nombre}</h2>
                <p className="tarjeta-ubicacion">{prop.ubicacion}</p>
                <p className="tarjeta-precio">{prop.precio}</p>
                </div>
            </div>
            ))}

            {propiedadesFiltradas.length === 0 && (
            <p className="sin-resultados">No se encontraron propiedades.</p>
            )}
        </div>
        </div>
    );
}


