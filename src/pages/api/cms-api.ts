import axios from "axios";
import { base_url } from "./base";

export async function news(){
    const res = await axios.post(`${base_url}/blog`)
    return res.data.data;
}