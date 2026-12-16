
import axios from "axios";

const API_URL = "http://localhost:5001/";

export const checkStatus = () => {
    return axios.get(API_URL);
};

export const addTaskToDB = (newTask) => {
    return axios.post(API_URL + "tasks", newTask);
};

export const fetchAllTasks = () => {
    return axios.get(API_URL + "tasks");
};

