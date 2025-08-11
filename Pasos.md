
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
### Esto genera la bd y crea las tablas
```bash
npx prisma migrate dev --name init
```

### Instalamos prisma client
```bash
npm install @prisma/client
```

### Instalamos class validator para controlar nuestros dto
```bash
npm i --save class-validator class-transformer
```

### Instalamos passport y passport-local con sus tipos de ts
```bash
npm install --save @nestjs/passport passport passport-local
npm install --save-dev @types/passport-local    
```

### Instalamos jwt y passport
```bash
npm install --save @nestjs/jwt passport-jwt
npm install --save-dev @types/passport-jwt
```

### Instalamos bcrypt
```bash
npm i bcrypt
npm i -D @types/bcrypt
```