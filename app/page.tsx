// "use client";

// import {
//   increment,
//   decrement,
//   reset,
// } from "@/lib/features/counter/counterSlice";
// import { RootState } from "@/lib/store";

// import { Minus, Plus, RotateCcw } from "lucide-react";
// import { useDispatch, useSelector } from "react-redux";

// export default function Home() {
//   const dispatch = useDispatch();
//   const count = useSelector((state: RootState) => state.counter.value);

//   return (
//     <main className="flex flex-col items-center justify-center min-h-screen gap-6">
//       <h1 className="text-4xl font-bold">Redux Counter</h1>

//       <h2 className="text-[100px] font-bold">{count}</h2>

//       <div className="flex gap-4">
//         <button
//           aria-label="Decrement"
//           onClick={() => dispatch(decrement())}
//           className="bg-red-500 text-white p-3 rounded-full hover:bg-red-600 transition"
//         >
//           <Minus size={24} />
//         </button>

//         <button
//           aria-label="Reset"
//           onClick={() => dispatch(reset())}
//           className="bg-amber-500 text-white p-3 rounded-full hover:bg-amber-600 transition"
//         >
//           <RotateCcw size={24} />
//         </button>

//         <button
//           aria-label="Increment"
//           onClick={() => dispatch(increment())}
//           className="bg-emerald-500 text-white p-3 rounded-bl-2xl hover:bg-emerald-600 transition"
//         >
//           <Plus size={24} />
//         </button>
//       </div>
//     </main>
//   );
// }

"use client";

import {
  increment,
  decrement,
  reset,
} from "@/lib/features/counter/counterSlice";
import { RootState } from "@/lib/store";

import { Minus, Plus, RotateCcw } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";

export default function Home() {
  const dispatch = useDispatch();
  const count = useSelector((state: RootState) => state.counter.value);

  return (
    <main className="min-h-screen flex items-center justify-center bg-zinc-950">
      <div className="w-[340px] rounded-[40px] bg-black p-6 shadow-2xl border border-zinc-800">
        {/* Display */}
        <div className="h-40 flex items-end justify-center px-4 border-2 rounded-2xl">
          <h1 className="text-white text-7xl font-light tracking-tight self-center">
            {count}
          </h1>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-3 gap-4 p-5">
          <button
            aria-label="Reset"
            onClick={() => dispatch(reset())}
            className=" 
                        group
                        h-20 w-20 rounded-full
                        bg-zinc-500 text-white
                        flex items-center justify-center
                        shadow-lg shadow-zinc-500/30
                        hover:scale-105
                        hover:shadow-xl
                        active:scale-90
                        transition-all duration-200 ease-out
                      "
                      >
             <RotateCcw  size={28}   className="transition-transform duration-500 group-hover:rotate-180"/>
          </button>

          <button
            aria-label="Decrement"
            onClick={() => dispatch(decrement())}
            className="
                        group
                        h-20 w-20 rounded-full
                        bg-orange-500 text-white
                        flex items-center justify-center
                        shadow-lg shadow-orange-500/30
                        hover:scale-105
                        hover:shadow-xl hover:shadow-orange-500/50
                        active:scale-90
                        transition-all duration-200 ease-out
                      "
                      >
            <Minus
              size={30}
              className="transition-transform duration-200 group-hover:-rotate-12"/>
          </button>

          <button
            aria-label="Increment"
            onClick={() => dispatch(increment())}
            className="
                      group
                      h-20 w-20 rounded-full
                      bg-orange-500 text-white
                      flex items-center justify-center
                      shadow-lg shadow-orange-500/30
                      hover:scale-105
                      hover:shadow-xl hover:shadow-orange-500/50
                      active:scale-90
                      transition-all duration-200 ease-out
                    "
                  >
            <Plus
              size={30}
              className=" transition-transform duration-200 group-hover:rotate-90"
            />
          </button>
        </div>
      </div>
    </main>
  );
}
