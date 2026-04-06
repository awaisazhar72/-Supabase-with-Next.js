import React from "react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle
} from "@/components/ui/card";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { toast } from "sonner";

import client from "@/api/client";

const Login = () => {

     const handleSignup = async (e) => {
            e.preventDefault();
            const email = e.target[0]?.value
            const password = e.target[1]?.value;
            console.log(email, password);

            if(!email || !password){
                toast.error("email and password are required" )
                return;
            }

            const {data , error } = await client.auth.signInWithPassword({email, password})
         

           if (error){
            toast.error("unable to sigin. Please try again")
           }
     };

    return (
     <Card>     
            <CardHeader>
                <CardTitle>Login</CardTitle>
                <CardDescription>
                    Enter  email and password to Login
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSignup}>
                    <div className="flex flex-col gap-6">
                        <div className="grid gap-2">
                            <Label>Email</Label>
                            <input id="email" type="email" required placeholder="example@gmail.com" />
                        </div>
                           <div className="grid gap-2">
                            <Label>password</Label>
                            <input id="password" type="password" required placeholder="enter password" />
                        </div>
                        <Button type="submit" className="w-full">Login</Button>
                    </div>
                    </form> 
            </CardContent>
                
           
        </Card>
                )   
}

export default Login
