import {Tabs, TabsContent,TabsTrigger,TabsList} from '@/components/ui/tabs'
import Login from './Login'
import Signup from './Signup'

const Auth = () => {
    return <Tabs defaultValue = "login" className= "w-[400px] mt-[150px] ">

        <TabsList className= "grid w-full grid-cols-2">
            <TabsTrigger value = "login">Login </TabsTrigger>
            <TabsTrigger value = "Signup">Sign up</TabsTrigger>
        </TabsList>
        <TabsContent value="login">
            <Login/>
        </TabsContent>
        <TabsContent value="Signup">   
            <Signup/>
        </TabsContent>
    </Tabs> 
}  

export default Auth;