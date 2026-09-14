const cx = (...parts: Array<string | false | undefined | null>) => parts.filter(Boolean).join(" ");

export default cx;
