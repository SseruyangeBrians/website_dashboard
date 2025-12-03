  import { logo } from "../assets";
import PrimaryButton from "../shared/components/PrimaryButton";
import { House } from "lucide-solid";
import { navigationLinks } from "../shared/utils/utils";
import { useLocation, A } from "@solidjs/router";
import { onMount } from "solid-js";

const Layout = (props: any) => {
  const location = useLocation();

  onMount(() => {
    const currentPath = location.pathname;
    console.log("Current Path:", currentPath);
  });

  return (
    <div class="w-full h-screen overflow-x-auto flex p-0">
      <div class="h-full w-[18%] border-r border-gray-200 border-r-1 py-[30px] px-1 bg-white">
        <img src={logo} alt="" />
        <PrimaryButton
          startIcon={<House />}
          onClick={() => {}}
          text="Dashboard"
          class="bg-primary w-[220px] flex justify-start items-center gap-2 px-4 py-[8px] rounded text-neutral-content font-bold ml-2 text-xs mt-[30px]"
        />
      </div>
      <div class="h-screen overflow-hidden w-[83%] bg-[#F5F5F5] flex flex-col">
        <div class="h-[50px] w-full bg-white py-2 flex justify-center items-center border-b border-gray-200 border-b-1">
          <h3 class="font-bold">DASHBOARD</h3>
        </div>
        <div class="w-full h-[100px] py-2 px-2 flex flex-wrap gap-3">
          {navigationLinks.map((link) => {
            return (
              <A
                href={link.href}
                class={`w-auto h-auto rounded flex justify-center items-center py-1 px-1 border cursor-pointer
                                    hover:text-primary hover:border-primary ${
                                      location.pathname === link.href
                                        ? "bg-primary border-none text-white"
                                        : ""
                                    }`}
              >
                <p
                  class={`text-sm ${
                    location.pathname === link.href ? "text-white" : ""
                  }`}
                >
                  {link.name}
                </p>
              </A>
            );
          })}
        </div>
        <div class="flex-1 w-full overflow-hidden">
          {props.children}
        </div>
      </div>
    </div>
  );
};

export default Layout;
