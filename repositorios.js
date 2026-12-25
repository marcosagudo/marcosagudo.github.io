// Repositorios públicos que se enseñan. n: nombre, l: lenguaje, f: fecha, d: descripción,
// a: de dónde sale el código, c: fragmento, p: página propia si la tiene.
const REPOSITORIOS = [
  {
    "n": "fitclub-app",
    "l": "Java",
    "f": "Mayo de 2026",
    "d": "Mi proyecto final de 1.º: socios, clases y reservas de un gimnasio, con JavaFX y MySQL. Trabajo en grupo.",
    "a": "Consulta de clases futuras con plazas libres",
    "c": "SELECT c.id, c.nombre, c.profesor, c.fecha_hora, c.aforo_max,\n       (c.aforo_max - COUNT(r.id)) AS plazas_libres\nFROM clase c\nLEFT JOIN reserva r ON c.id = r.clase_id\nWHERE c.fecha_hora > NOW()\nGROUP BY c.id, c.nombre, c.profesor, c.fecha_hora, c.aforo_max\nHAVING plazas_libres > 0\nORDER BY c.fecha_hora",
    "p": "#/proyectos/fitclub"
  },
  {
    "n": "MAguRevents",
    "l": "Kotlin",
    "f": "Diciembre de 2026",
    "d": "Aplicación Android con Jetpack Compose. Está empezada: de momento tiene las pantallas de acceso y de registro.",
    "a": "MainActivity.kt",
    "c": "TextField(\n    value = email,\n    onValueChange = { newEmail -> email = newEmail },\n    placeholder = { Text(\"ejemplo.tierno@gmail.com\") },\n    leadingIcon = { Icon(Icons.Default.Email, contentDescription = \"Correo\") },\n    modifier = Modifier\n        .fillMaxWidth()\n        .padding(20.dp, 2.dp, 20.dp, 20.dp)\n)"
  },
  {
    "n": "concurrency",
    "l": "Java",
    "f": "Octubre de 2026",
    "d": "Ejercicios de clase sobre hilos: semáforos, bloqueos, sincronización y sumas en paralelo.",
    "a": "Cuenta.java",
    "c": "public synchronized boolean retirar(int cantidad) {\n    try {\n        if (saldo >= cantidad) {          // 1. comprobar\n            Thread.sleep(50);\n            saldo = saldo - cantidad;     // 2. actuar\n            return true;\n        }\n        return false;\n    } catch (InterruptedException e) {\n        throw new RuntimeException(e);\n    }\n}"
  },
  {
    "n": "building-opp-multimodule",
    "l": "Java",
    "f": "Febrero de 2026",
    "d": "Gestión de un edificio, sus apartamentos y sus propietarios. Está dividido en cuatro módulos de Maven.",
    "a": "Building.java",
    "c": "public Apartment findApartment(int floor, String door) {\n    for (var apartment : apartments) {\n        if (apartment.getFloor() == floor && apartment.getDoor().equals(door)) {\n            return apartment;\n        }\n    }\n    return null;\n}"
  },
  {
    "n": "grandesalmacenes-generics",
    "l": "Java",
    "f": "Enero de 2026",
    "d": "Práctica de clases genéricas con las secciones de unos grandes almacenes.",
    "a": "Section.java",
    "c": "public class Section<T extends Product> {\n    private int planta;\n    private String gerentName;\n    private T[] products;\n    // ...\n    public void info() {\n        System.out.println(\"Planta: \" + planta + \". Nombre del gerente: \" + gerentName + \". Productos: \");\n        for (T product:products){\n            product.showInfo();\n        }\n    }\n}"
  },
  {
    "n": "tarea3",
    "l": "Java",
    "f": "Diciembre de 2025",
    "d": "Entrega de Programación: departamentos y empleados de una empresa, con un menú de consola.",
    "a": "CompanyApp.java",
    "c": "Departamento depepartamento = null;\nfor (Departamento depart : empresa.getDepartamentos()) {\n    if (depart.getName().equalsIgnoreCase(nombreDep)) {\n        depepartamento = depart;\n    }\n}\nif (depepartamento == null) {\n    System.out.println(\"No se encuentra el departamento\");\n}"
  },
  {
    "n": "task-refactor",
    "l": "Java",
    "f": "Diciembre de 2025",
    "d": "Entrega de Entornos de Desarrollo: ordenar un programa separándolo en métodos cortos.",
    "a": "Refactor.java",
    "c": "private static int getNum(Scanner scanner) {\n    int num;\n    do {\n        System.out.print(\"Introduce un entero positivo: \");\n        num = scanner.nextInt();\n        scanner.nextLine();\n    } while (num <= 0);\n    return num;\n}"
  },
  {
    "n": "PcCasa",
    "l": "Java",
    "f": "Diciembre de 2025",
    "d": "Ejercicios de objetos de 1.º: aerolínea, banco, biblioteca, edificio, instituto y taller.",
    "a": "Aerolinea.java",
    "c": "public boolean equals(Object o) {\n    if (o == null || getClass() != o.getClass()) return false;\n    Aerolinea aerolinea = (Aerolinea) o;\n    return Objects.equals(name, aerolinea.name) && Objects.equals(flights, aerolinea.flights);\n}"
  },
  {
    "n": "Repositorio",
    "l": "Java",
    "f": "Noviembre de 2025",
    "d": "Mis primeros ejercicios de Java: condicionales, bucles, métodos y arrays.",
    "a": "Forexercises/Ej1.java",
    "c": "public class Ej1 {\n    public static void main(String[] args){\n        Scanner scanner = new Scanner(System.in);\n        System.out.println(\"Escriba un numero \");\n        int numero = scanner.nextInt();\n        scanner.nextLine();\n\n        System.out.println(\"Introduzca un mensaje\");\n        String mensaje= scanner.nextLine();\n\n\n        for (int i= 0; i<numero; i++){\n            System.out.println(mensaje);\n\n        }\n    }\n}"
  }
];
