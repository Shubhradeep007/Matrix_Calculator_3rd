import "./App.css";
import MatrixProvider from "./hooks/matrix/MatrixProvider";
import { Toaster } from 'react-hot-toast'; 
import { RouterProvider } from "react-router-dom";
import routing from "./routes/Routing";

function App() {
  return (
    <>
      <MatrixProvider>
        <Toaster position="top-right" toastOptions={{
          style: {
            minWidth: 300, 
          },
        }}/>
        <RouterProvider router={routing} />
      </MatrixProvider>
    </>
  );
}

export default App;
