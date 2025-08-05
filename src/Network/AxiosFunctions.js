import axios from "axios";

export function fetchServices() {
  return axios
    .get("https://68823a6d66a7eb81224de7d8.mockapi.io//Services_Table")
    .then((response) => response.data)
    .catch((error) => {
      console.error("Error fetching services:", error);
      throw error;
    });
}

export function getDataById(id){
  return axios
    .get(`https://68823a6d66a7eb81224de7d8.mockapi.io//Services_Table/${id}`)
    .then((response) => response.data)
    .catch((error) => {
      console.error("Error fetching services:", error);
      throw error;
    });

}

export function updateAndFetchAllServices(id, updatedData) {
  return axios
    .put(`https://68823a6d66a7eb81224de7d8.mockapi.io/Services_Table/${id}`, updatedData)
    .then(() => {
      return axios.get("https://68823a6d66a7eb81224de7d8.mockapi.io//Services_Table")

    })
    .then(response => response.data) 
    .catch(error => {
      console.error("Error updating service:", error);
      throw error;
    });
}
