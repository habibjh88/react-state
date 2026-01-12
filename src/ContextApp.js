import React, {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

import { Table, Button, Input, Space } from "antd";

/* =========================================================
   1. CONTEXT
========================================================= */
const PostContext = createContext();

/* =========================================================
   2. PROVIDER (API + PAGINATION LOGIC)
========================================================= */
export function PostProvider({ children }) {

    const defaultPagination = {
        current: 1,
        pageSize: 5,
        total: 0,
    };

    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [pagination, setPagination] = useState(defaultPagination);

    // Fetch posts (server-side pagination)
    const fetchPosts = async (page, pageSize) => {
        setLoading(true);

        const res = await fetch(
            `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${pageSize}`
        );

        const data = await res.json();

        // JSONPlaceholder sends total count in headers
        const total = Number(res.headers.get("x-total-count"));

        setPosts(data);

        setPagination((prev) => ({
            ...prev,
            current: page,
            pageSize,
            total,
        }));

        setLoading(false);
    };

    // Add post
    const addPost = async (post) => {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(post),
        });

        const newPost = await res.json();

        setPosts((prev) => [newPost, ...prev]);
        setPagination((prev) => ({
            ...prev,
            total: prev.total + 1,
        }));
    };

    // Delete post
    const deletePost = async (id) => {
        await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
            method: "DELETE",
        });

        setPosts((prev) => prev.filter((p) => p.id !== id));
        setPagination((prev) => ({
            ...prev,
            total: prev.total - 1,
        }));
    };

    useEffect(() => {
        fetchPosts(pagination.current, pagination.pageSize);
    }, [pagination.current, pagination.pageSize]);

    return (
        <PostContext.Provider
            value={{
                posts,
                loading,
                pagination,
                fetchPosts,
                addPost,
                deletePost,
            }}
        >
            {children}
        </PostContext.Provider>
    );
}

/* =========================================================
   3. CUSTOM HOOK
========================================================= */
function usePosts() {
    const context = useContext(PostContext);
    if (!context) {
        throw new Error("usePosts must be used inside PostProvider");
    }
    return context;
}

/* =========================================================
   4. CONSUMER (ANT TABLE + PAGINATION)
========================================================= */
function PostTable() {
    const { posts, loading, pagination, fetchPosts, addPost, deletePost } = usePosts();

    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");

    const columns = [
        {
            title: "ID",
            dataIndex: "id",
            width: 80,
        },
        {
            title: "Title",
            dataIndex: "title",
        },
        {
            title: "Body",
            dataIndex: "body",
        },
        {
            title: "Action",
            render: (_, record) => (
                <Button danger onClick={() => deletePost(record.id)}>
                    Delete
                </Button>
            ),
        },
    ];

    return (
        <div style={{ width: "900px", margin: "40px auto" }}>
            <h2>Context API + AntD Table + Pagination</h2>

            {/* ADD POST */}
            <Space style={{ marginBottom: 16 }}>
                <Input
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <Input
                    placeholder="Body"
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                />
                <Button
                    type="primary"
                    onClick={() => {
                        if (!title || !body) return;
                        addPost({ title, body, userId: 1 });
                        setTitle("");
                        setBody("");
                    }}
                >
                    Add Post
                </Button>
            </Space>

            {/* TABLE */}
            <Table
                rowKey="id"
                columns={columns}
                dataSource={posts}
                loading={loading}
                pagination={{
                    current: pagination.current,
                    pageSize: pagination.pageSize,
                    total: pagination.total,
                    showSizeChanger: true,
                    onChange: (page, pageSize) => {
                        fetchPosts(page, pageSize);
                    },
                }}
            />
        </div>
    );
}

/* =========================================================
5. APP
========================================================= */
export default function ContextApp() {
    return (
        <PostProvider>
            <PostTable />
        </PostProvider>
    );
}