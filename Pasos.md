
## Configuracion de proyecto


### Instalamos dotenv
```bash
npm i dotenv
```

### Instalamos prisma
```bash
npm i prisma
```

### Generamos un schema para postgress
```bash
npx prisma init --datasource-provider postgresql
```

### Creamos nuestros esquemas de db y luego ejecutamos este comando
```bash
npx prisma migrate dev --name init
```