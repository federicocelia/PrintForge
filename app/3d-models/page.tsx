import ModelsGrid from "@/app/components/ModelsGrid";
import type { ModelsPageProps } from "@/app/types";
import { getModels } from "@/app/lib/models";

export const dynamic = "force-dynamic";

export default async function Page({ searchParams }: any) {
  const models = await getModels();
  const query = await searchParams;

  let filteredModels = await models;
  if (query) {
    const searchTerm = (query.searchModel ?? "").toLowerCase();

    filteredModels = filteredModels.filter((model) => {
      return (
        model.name?.toLowerCase().includes(searchTerm) ||
        model.description?.toLowerCase().includes(searchTerm)
      );
    });
  }

  return (
    <>
      {/* form goes here */}
      <form>
        <label htmlFor="searchModel">search model by name or description</label>
        <input name="searchModel" type="text" placeholder="E.g. art" />
      </form>
      <ModelsGrid title="3D Models" models={filteredModels} />
    </>
  );
}
