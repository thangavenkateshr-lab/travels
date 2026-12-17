"use client";
import {useParams} from "next/navigation";
export default function SinglePlacePage(){
    const params = useParams()
    return(
        <div>
            <p>Place{params.id}</p>
        </div>
    )
}