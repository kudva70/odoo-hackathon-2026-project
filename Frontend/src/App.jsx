// import AppRoutes from "./routes/AppRoutes";

// function App() {
//   return <AppRoutes />;
// }

// export default App;



import { useEffect } from "react";
import { testSupabase } from "./auth/testAuth";

function App() {
  useEffect(() => {
    testSupabase();
  }, []);

  return (
    <div>
      <h1>Dayflow</h1>
    </div>
  );
}

export default App;