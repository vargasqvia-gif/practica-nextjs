//export default function page() {
 // return <h1>Dashboard Page: Welcome!</h1>;
////}

import { fetchRevenue } from '@/app/lib/data';

export default async function page() {
  const revenueData = await fetchRevenue(); 
  
  return (
    <main>
      <h1>Dashboard page: Datos Cargados</h1>
      <p>La carga de datos fue exitosa después del delay de 3 segundos.</p>
      <pre className="mt-4 p-2 bg-gray-100 rounded">
        {JSON.stringify(revenueData, null, 2)}
      </pre>
      
    
    </main>
  );
}