
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import CreateBlog from "./pages/CreateBlog";
import BlogDetails from "./pages/BlogDetails";
import EditBlog from "./pages/EditBlog";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />
                <Route path="/create-blog" element={<CreateBlog />} />
                <Route path="/blogs/:id" element={<BlogDetails />} />
                <Route path="/edit-blog/:id" element={<EditBlog />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
