declare module "*.md" {
  const MDXComponent: (props: Record<string, unknown>) => React.ReactNode;
  export default MDXComponent;
}

declare module "*.mdx" {
  const MDXComponent: (props: Record<string, unknown>) => React.ReactNode;
  export default MDXComponent;
}
