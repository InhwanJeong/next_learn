// import { MDXRemote } from "next-mdx-remote/rsc";
// import fs from "fs";
// import path from "path";
// import matter from "gray-matter";

import Temp from "@/markdown/terms-of-use.mdx";

// const components = {};

export default async function TermsPage() {
  // const filePath = path.join(process.cwd(), "markdown", "terms-of-use.mdx");
  // const fileContent = fs.readFileSync(filePath, "utf8");

  // const { content } = matter(fileContent);
  return (
    <div className="prose mx-auto p-6">
      <Temp />
    </div>
  );

  // return (
  //   <div className="prose mx-auto p-6">
  //     <MDXRemote source={content} components={components} />
  //   </div>
  // );
}
