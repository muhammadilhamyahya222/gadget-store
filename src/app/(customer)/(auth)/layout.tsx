import { Poppins } from "next/font/google";

const poppins = Poppins({
    subsets: ["latin-ext"],
    weight: ["300", "400", "500", "700", "800"],
});

import '../../globalsLanding.css'

export default function AuthRootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return <div className={poppins.className}>{children}</div>;
}
