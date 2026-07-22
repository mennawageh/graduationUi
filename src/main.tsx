import { Provider } from 'react-redux'
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import {router} from "./routes/Router";
import './index.css';
import {store} from "./app/store";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <RouterProvider router={router}  />
  </Provider>
);