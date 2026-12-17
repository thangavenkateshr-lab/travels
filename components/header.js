"use client"
import { useRouter } from "next/navigation"
export default function Header(){
    const router = useRouter();
    return(
        <div className="flex flex-row justify-between items-center p-5 bg-white shadow-lg">
            <p>Venky Travels</p>
            <div className="flex flex-row gap-5 items-center">
                <p onClick={() => {router.push("/")}}>Home</p>
                <p onClick={() => {router.push("/categories")}}>Categories</p>
                <p>About</p>
                <p>Contact</p>
            </div>
        </div>
    )
}