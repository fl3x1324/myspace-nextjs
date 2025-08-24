import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export function ProfileForm({ user }: any) {

  const updateUser = async (formData: FormData) => {
    'use server';
    const session = await auth();
    await prisma.user.update({
      where: {
        id: session?.user?.id
      }, data: {
        name: formData.get('name')?.toString(),
        bio: formData.get('bio')?.toString(),
        age: parseInt(formData.get('age')?.toString()!),
        image: formData.get('image')?.toString()
      }
    });
    revalidatePath('/dashboard');
    // const body = {
    //   name: formData.get('name'),
    //   bio: formData.get('bio'),
    //   age: formData.get('age'),
    //   image: formData.get('image'),
    // };

    // const res = await fetch('/api/users', {
    //   method: 'PUT',
    //   body: JSON.stringify(body),
    //   headers: {
    //     'Content-Type': 'application/json',
    //   },
    // });

    // await res.json();
  };

  return (
    <div>
      <h2>Edit Your Profile</h2>
      <form action={updateUser}>
        <label htmlFor="name">Name</label>
        <input type="text" name="name" defaultValue={user?.name ?? ''} />
        <label htmlFor="bio">Bio</label>
        <textarea
          name="bio"
          cols={30}
          rows={10}
          defaultValue={user?.bio ?? ''}
        ></textarea>
        <label htmlFor="age">Age</label>
        <input type="text" name="age" defaultValue={user?.age ?? 0} />
        <label htmlFor="image">Profile Image URL</label>
        <input type="text" name="image" defaultValue={user?.image ?? ''} />

        <button type="submit">Save</button>
      </form>
    </div>
  );
}
