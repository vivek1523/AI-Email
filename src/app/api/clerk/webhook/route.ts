import { db } from '@/server/db';

export const POST = async (req:Request)=>{
    const { data } = await req.json();

    console.log(data)

    let emailAddress = data.email_addresses[0]?.email_address || null
    const firstName = data.first_name
    const lastName = data.last_name
    const imageUrl = data.image_url
    const id = data.id

if (data.email_addresses && data.email_addresses.length > 0) {
  emailAddress = data.email_addresses[0].email_address;
}

    console.log("Email Address "+ emailAddress)

    await db.user.create({
        data:{
            id: id,
            emailAddress: emailAddress,
            firstName: firstName,
            lastName: lastName,
            imageUrl: imageUrl
        }
    })

    console.log("User Created")

    return new Response("Webhook receiced", { status: 200});
}