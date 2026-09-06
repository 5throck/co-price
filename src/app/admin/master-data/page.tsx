import { getMasterDataAction } from "@/app/actions/masterData";
import MasterDataEditor from "./MasterDataEditor";

export default async function MasterDataPage() {
  const data = await getMasterDataAction();

  return (
    <div className="p-10 space-y-10">
      <header>
        <h1 className="text-4xl font-black text-white uppercase tracking-tighter mb-2">
          Master Data
        </h1>
        <p className="text-gray-500 text-sm font-medium tracking-wide">
          Platform-wide reference data managed by administrators. Users consume these
          defaults in their simulations; business work itself stays with users.
        </p>
      </header>
      <MasterDataEditor
        initialRates={data.rates}
        initialConfigs={data.configs.map((c) => ({ ...c, updatedAt: c.updatedAt.toISOString() }))}
      />
    </div>
  );
}
