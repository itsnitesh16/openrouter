import { treaty } from '@elysiajs/eden'
import "./index.css";
import type { App } from "primary-backend"
import { useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import { Signup } from "./pages/Signup";
import { Landing } from "./pages/Landing";
import { Signin } from "./pages/Signin";
import { Dashboard } from "./pages/Dashboard";
import { ApiKeys } from "./pages/ApiKeys";
import { Credits } from "./pages/Credits";
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import { ElysiaClientContextProvider } from "./providers/Eden";



const client = treaty<App>("localhost:3000", {
  fetch: {
    credentials: "include"
  }
})
const queryClient = new QueryClient()


export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ElysiaClientContextProvider value={client}>

        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/signin" element={<Signin />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/apikeys" element={<ApiKeys />} />
            <Route path="/credits" element={<Credits />} />
          </Routes>

        </BrowserRouter>
      </ElysiaClientContextProvider>
    </QueryClientProvider>
  );
}

export default App;
