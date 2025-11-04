import React from "react";
import { getBrandById } from "../../lib/data";
import { redirect } from "next/navigation";
import { Tedit } from "@/types";
import FormBrand from "../../_components/form-brand";

export default async function EditPage({ params }: Tedit) {
    const data = await getBrandById(params.id);

    if (!data) {
        return redirect("/dashboard/brands");
    }
    return <FormBrand type="EDIT" data={data} />;
}
