import Image from "next/image";
import React from "react";

function About() {
  return (
    <div>
      <Image
        src="https://images.pexels.com/photos/40146271/pexels-photo-40146271.jpeg"
        alt="File icon"
        width={300}
        height={300}
        style ={{width:300, objectFit:"cover", marginRight: "3rem"}}
      />

      <Image
        src="https://images.pexels.com/photos/40146271/pexels-photo-40146271.jpeg"
        alt="File icon"
        width={50}
        height={50}
        style ={{width:300, height:300, objectFit:"cover"}}
      />
    </div>
  );
}

export default About;
