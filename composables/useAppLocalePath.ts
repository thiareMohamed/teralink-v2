export const useAppLocalePath = () => {
  const { locale } = useI18n();

  return (path: string) => {
    const [pathnameWithQuery, hash] = path.split("#");
    const [pathname, queryString] = pathnameWithQuery.split("?");

    const params = new URLSearchParams(queryString ?? "");
    params.set("lang", locale.value);

    const normalizedPath = pathname || "/";
    const query = params.toString();
    const fragment = hash ? `#${hash}` : "";

    return `${normalizedPath}${query ? `?${query}` : ""}${fragment}`;
  };
};
