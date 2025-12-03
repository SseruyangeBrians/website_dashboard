import { type Component } from "solid-js";

const TableDetails = () => {
  return (
    <div class="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
      <div class="bg-white shadow-sm overflow-hidden">
        <div class="grid grid-cols-12 border-b border-gray-200 mt-4">
          <div class="col-span-1 px-4 py-3 text-sm font-bold italic text-gray-700"></div>
          <div class="col-span-3 px-4 py-3 text-left font-bold italic text-gray-700">
            Name
          </div>
          <div class="col-span-8 px-4 py-3 text-left font-bold italic text-gray-700">
            Detail
          </div>
        </div>
      </div>
    </div>
  );
};

export default TableDetails;
