// type Post ={
//   id: string;
//   title: string;
// }

// export default async function Page(){
//   const data = await fetch("https://api.vercel.app/blog");
//   const posts: Post[] = await data.json();
//   return(
//     <ul>
//       {posts.map((post)=> (
//         <li key={post.id}>{post.title}</li>

//       ))}
//     </ul>
//   )
// }

import React from 'react'
import Categories from '@/components/Categories'
import Products from '@/components/Products/Products'
import { Container } from '@mui/material'

function page() {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
      <Categories />
      <Products />
    </Container>
  )
}

export default page
