import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const initialState = {
    tasksList: [],
    selectedTask: {},
    isLoading: false,
    error:'',
}

const BASE_URL = `http://localhost:8000`;

//GET
export const createTaskFromServer = createAsyncThunk(
    "tasks/createTaskFromServer",
    async (_, rejectWithValue) =>{
            const response = await fetch(`${BASE_URL}/tasks`);
         if(response.ok){
                const data = await response.json();
                return data;
            } else {
                return rejectWithValue({error: 'Failed to add task'});
            }
    }
)
//GET
export const getTaskFromServer = createAsyncThunk(
    "tasks/getTaskFromServer",
    async (task, rejectWithValue) =>{
            const response = await fetch(`${BASE_URL}/tasks/${task?.id}`);
         if(response.ok){
                const data = await response.json();
                return data;
            } else {
                return rejectWithValue({error: 'Failed to add task'});
            }
    }
)
//POST
export const addTaskToServer = createAsyncThunk(
    "tasks/addTaskToServer",
    async (task, rejectWithValue) =>{
        const response = await fetch(`${BASE_URL}/tasks`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json; charset=UTF-8'
                },
                body: JSON.stringify(task)
            });
            if(response.ok){
                const data = await response.json();
                return data;
            } else {
                return rejectWithValue({error: 'Failed to add task'});
            }
    }
)
//PATCH
export const updateTaskFromServer = createAsyncThunk(
    "tasks/updateTaskFromServer",
    async (task, rejectWithValue) =>{
        const response = await fetch(`${BASE_URL}/tasks/${task?.id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json; charset=UTF-8'
                },
                body: JSON.stringify(task)
            });
            if(response.ok){
                const data = await response.json();
                return data;
            } else {
                return rejectWithValue({error: 'Failed to update task'});
            }
    }
)
//DELETE
export const deleteTaskFromServer = createAsyncThunk(
    "tasks/deleteTaskFromServer",
    async (task, rejectWithValue) =>{
        const response = await fetch(`${BASE_URL}/tasks/${task?.id}`, {
                method: 'delete',
                headers: {
                    'Content-Type': 'application/json; charset=UTF-8'
                },
                body: JSON.stringify(task)
            });
            if(response.ok){
                const data = await response.json();
                return data;
            } else {
                return rejectWithValue({error: 'Failed to delete task'});
            }
    }
)

const taskSlice = createSlice({
    name: "taskSlice",
    initialState,
    reducers:{
        addTaskToList: (state, action) => {
            const id = Math.random() * 100;
            let task = {...action.payload, id: id};
            state.tasksList.push(task);
        },
        removeTaskFromList: (state, action) => {
            state.tasksList = state.tasksList.filter((keys) => keys.id !== action.payload.id)
        },
        updateTaskInList: (state, action) => {
            state.tasksList = state.tasksList.map((keys) =>{
                if(keys.id === action.payload.id){
                    return action.payload;
                } else {
                    return keys;
                }
            })
        },
        setSelectedTask: (state, action) => {
            state.selectedTask = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder
        .addCase(createTaskFromServer.pending, (state)=>{
            state.isLoading = true;
        })
        .addCase(createTaskFromServer.fulfilled, (state, action)=>{
            state.isLoading = false;
            state.error = '';
            state.tasksList = action.payload;
        })
        .addCase(createTaskFromServer.rejected, (state, action)=> {
            state.error = action.payload.error;
            state.isLoading = false;
            state.tasksList = [];
        })
        .addCase(addTaskToServer.pending, (state)=>{
            state.isLoading = true;
        })
        .addCase(addTaskToServer.fulfilled, (state, action)=>{
            state.isLoading = false;
            state.error = '';
            state.tasksList.push(action.payload);
        })
        .addCase(addTaskToServer.rejected, (state, action)=> {
            state.error = action.payload.error;
            state.isLoading = false;
        })
        .addCase(updateTaskFromServer.pending, (state)=>{
            state.isLoading = true;
        })
        .addCase(updateTaskFromServer.fulfilled, (state, action)=>{
            state.isLoading = false;
            state.error = '';
            state.tasksList = state.tasksList.map((keys) =>{
                if(keys.id === action.payload.id){
                    return action.payload;
                } else {
                    return keys;
                }
            })
        })
        .addCase(updateTaskFromServer.rejected, (state, action)=> {
            state.error = action.payload.error;
            state.isLoading = false;
        })
        .addCase(deleteTaskFromServer.pending, (state)=>{
            state.isLoading = true;
        })
        .addCase(deleteTaskFromServer.fulfilled, (state, action)=>{
            state.isLoading = false;
            state.error = '';
            state.tasksList = state.tasksList.filter((keys) => keys.id !== action.payload.id)
        })
        .addCase(deleteTaskFromServer.rejected, (state, action)=> {
            state.error = action.payload.error;
            state.isLoading = false;
        })
        .addCase(getTaskFromServer.pending, (state)=>{
            state.isLoading = true;
        })
        .addCase(getTaskFromServer.fulfilled, (state, action)=>{
            state.isLoading = false;
            state.error = '';
            state.selectedTask = action.payload;
        })
        .addCase(getTaskFromServer.rejected, (state, action)=> {
            state.error = action.payload.error;
            state.isLoading = false;
        })
    }

});

export const { addTaskToList, removeTaskFromList, updateTaskInList, setSelectedTask } = taskSlice.actions;
export default taskSlice.reducer;