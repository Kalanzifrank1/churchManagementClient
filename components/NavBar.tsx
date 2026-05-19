"use client"
import Link from "next/link"
import { Button } from "./ui/button"
import { useMemo, useState } from "react"
import SideBar from "./SideBar"


const NavBar = () => {

    const [add, setAdd] = useState(0)
    useMemo

    const addNum = () => {
        const num = add + 1
        setAdd(num)
        // return num
    }

    const subNum = () => {
        const num = add - 1
        setAdd(num)
    }

    return (
        <div>
            <div>
                <Link href={"/"} className="mt-50">Home</Link>
                <Link href={"/about"}>About us</Link>
                <Button onClick={() => addNum()} variant={"secondary"}>+</Button>
                <Button onClick={() => subNum()} variant={"secondary"}>-</Button>
                <Button onClick={() => setAdd(0)} variant={"secondary"}>Reset</Button>
                <h3>{add}</h3>
            </div>
        </div>
    )
}

export default NavBar