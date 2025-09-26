import {inngest} from "../client";
import User from "../../models/user.js"
import { NonRetriableError } from "inngest";
import { sendEmail } from "../../utils/mailer";

export const onUserSignup = inngest.createFunction(

    {id: "on-user-signup", retries: 2},
    {event: "user/signup" },
    async({event,step}) => {
        try {
            const {email} = event.data
            const user = await step.run("get-user-email", async() => {
              const userObject = await User.findOne({email})
                if(!userObject){
                    throw new NonRetriableError("User No Longer Exists in Our Databases")
                }
                return userObject
            })

            await step.run("Send-Welcome-Email", async () => {
                const subject  = `Welcome to the app`
                const message = `Hi,
                \n\n
                Thanks for signing up, We are glad to have you onboard!
                `
                await sendEmail(user.email, subject, message)

            });
            return {success: true}

        } catch (error) {
            console.error("❌Error Running Step", error.message)
            return {success: false}
            
        }
    }

)