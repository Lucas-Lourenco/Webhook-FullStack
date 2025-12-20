export const SwaggerButton = () => {
  // Pegamos a URL do backend que você já configurou no .env da Vercel
  const swaggerUrl = `${import.meta.env.VITE_API_URL}/api`;

  return (
    <a 
      href={swaggerUrl} 
      target="_blank" 
      rel="noopener noreferrer"
      className="btn-swagger"
    >
      
      Documentação API (Swagger)
    </a>
  );
};