module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/Downloads/v0-student-task-manager-main/v0-student-task-manager-main/lib/task-store.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "taskStore",
    ()=>taskStore
]);
// In-memory store (replace with MongoDB later)
const tasks = [
    {
        id: "1",
        title: "Finish React Project",
        description: "Build a Tasks integration.",
        priority: "medium",
        dueDate: "2024-04-25",
        status: "pending",
        createdAt: new Date().toISOString()
    },
    {
        id: "2",
        title: "Study for Math Exam",
        description: "Post-gratte tasks passing: API integration.",
        priority: "high",
        dueDate: "2024-04-28",
        status: "pending",
        createdAt: new Date().toISOString()
    },
    {
        id: "3",
        title: "Read Chapter 4 of History Textbook",
        description: "Completed task early.",
        priority: "low",
        dueDate: "2024-04-22",
        status: "completed",
        createdAt: new Date().toISOString()
    }
];
const taskStore = {
    getAllTasks: ()=>{
        return tasks;
    },
    getTaskById: (id)=>{
        return tasks.find((task)=>task.id === id);
    },
    createTask: (data)=>{
        const newTask = {
            id: Date.now().toString(),
            ...data,
            status: "pending",
            createdAt: new Date().toISOString()
        };
        tasks.push(newTask);
        return newTask;
    },
    updateTask: (id, data)=>{
        const index = tasks.findIndex((task)=>task.id === id);
        if (index === -1) return null;
        tasks[index] = {
            ...tasks[index],
            ...data
        };
        return tasks[index];
    },
    deleteTask: (id)=>{
        const index = tasks.findIndex((task)=>task.id === id);
        if (index === -1) return false;
        tasks.splice(index, 1);
        return true;
    },
    toggleTaskStatus: (id)=>{
        const task = tasks.find((task)=>task.id === id);
        if (!task) return null;
        task.status = task.status === "pending" ? "completed" : "pending";
        return task;
    }
};
}),
"[project]/Downloads/v0-student-task-manager-main/v0-student-task-manager-main/app/api/tasks/[id]/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DELETE",
    ()=>DELETE,
    "GET",
    ()=>GET,
    "PATCH",
    ()=>PATCH
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$v0$2d$student$2d$task$2d$manager$2d$main$2f$v0$2d$student$2d$task$2d$manager$2d$main$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/v0-student-task-manager-main/v0-student-task-manager-main/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$v0$2d$student$2d$task$2d$manager$2d$main$2f$v0$2d$student$2d$task$2d$manager$2d$main$2f$lib$2f$task$2d$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/v0-student-task-manager-main/v0-student-task-manager-main/lib/task-store.ts [app-route] (ecmascript)");
;
;
async function GET(request, { params }) {
    const { id } = await params;
    const task = __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$v0$2d$student$2d$task$2d$manager$2d$main$2f$v0$2d$student$2d$task$2d$manager$2d$main$2f$lib$2f$task$2d$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["taskStore"].getTaskById(id);
    if (!task) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$v0$2d$student$2d$task$2d$manager$2d$main$2f$v0$2d$student$2d$task$2d$manager$2d$main$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Task not found"
        }, {
            status: 404
        });
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$v0$2d$student$2d$task$2d$manager$2d$main$2f$v0$2d$student$2d$task$2d$manager$2d$main$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(task);
}
async function PATCH(request, { params }) {
    const { id } = await params;
    const data = await request.json();
    const task = __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$v0$2d$student$2d$task$2d$manager$2d$main$2f$v0$2d$student$2d$task$2d$manager$2d$main$2f$lib$2f$task$2d$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["taskStore"].updateTask(id, data);
    if (!task) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$v0$2d$student$2d$task$2d$manager$2d$main$2f$v0$2d$student$2d$task$2d$manager$2d$main$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Task not found"
        }, {
            status: 404
        });
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$v0$2d$student$2d$task$2d$manager$2d$main$2f$v0$2d$student$2d$task$2d$manager$2d$main$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(task);
}
async function DELETE(request, { params }) {
    const { id } = await params;
    const success = __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$v0$2d$student$2d$task$2d$manager$2d$main$2f$v0$2d$student$2d$task$2d$manager$2d$main$2f$lib$2f$task$2d$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["taskStore"].deleteTask(id);
    if (!success) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$v0$2d$student$2d$task$2d$manager$2d$main$2f$v0$2d$student$2d$task$2d$manager$2d$main$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Task not found"
        }, {
            status: 404
        });
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$v0$2d$student$2d$task$2d$manager$2d$main$2f$v0$2d$student$2d$task$2d$manager$2d$main$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        success: true
    });
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__ced8bf99._.js.map