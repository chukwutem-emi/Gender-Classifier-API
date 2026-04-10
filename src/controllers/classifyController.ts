import {Request, Response} from "express"
import { getGender } from "../services/genderizeService";
import { GenderizeResponse } from "../types/genderizeTypes";



export const classifyName = async (req: Request, res: Response) => {
    const name = req.query.name;
    try {
        if (!name || name === "") {
            return res.status(400).json({
                status  : "error",
                message : "Name is required."
            });
        };
    
        if (typeof name !== "string") {
            return res.status(422).json({
                status  : "error",
                message : "Name must be a string"
            });
        };

        const startTotal = performance.now();
        const startAPI = performance.now();
        const data: GenderizeResponse = await getGender(name);
        const endAPI = performance.now();
        if (data.gender === null || data.count === 0) {
            return res.status(422).json({
                status  : "error",
                message : "No prediction available for the provided name"
            });
        };

        const probability = data.probability;
        const sample_size = data.count;

        const is_confident = probability >= 0.7 && sample_size >= 100;
    
        const processed_at = new Date().toISOString();

        const endTotal = performance.now();

        console.log(`⏱️ External API time: ${(endAPI - startAPI).toFixed(2)}ms`)
        console.log(`⏱️ Logic time: ${(endTotal - endAPI).toFixed(2)}ms`)
        console.log(`⏱️ Total time: ${(endTotal - startTotal).toFixed(2)}ms`)
    
        return res.status(200).json({
            status : "success",
            data   : {
                name,
                gender : data?.gender,
                probability,
                sample_size,
                is_confident,
                processed_at
            }
        });
    } catch (err: any) {
        console.log("ERROR:", err.message);
        return res.status(500).json({
            status  : "error",
            message : "Internal server error."
        });
    };
};