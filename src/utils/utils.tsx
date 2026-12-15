import { Loader2 } from "lucide-react";

function IsLoadingShow(){
return (
<div className="flex min-h-[240px] items-center justify-center">
<div className="flex flex-col items-center gap-2">
<div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50">
<Loader2
size={18}
className="animate-spin text-blue-900"
/>
</div>

<p className="text-[11px] font-medium text-slate-500">
Loading...
</p>
</div>
</div>
)
}

export default IsLoadingShow


import type { UseFormRegisterReturn } from "react-hook-form";

interface InputTextProps {
  register: UseFormRegisterReturn;
}

export function InputText({ register }: InputTextProps) {
  return (
    <input
      {...register}
      type="text"
      placeholder="Enter deliverable..."
      className="h-9 w-full rounded border-b  px-3 text-xs outline-none focus:border-blue-800 focus:ring-blue-100"
    />
  );
}



// import Select from "react-select";

// const schoolTypes = [
//   { value: "BASIC", label: "Basic School" },
//   { value: "SECONDARY", label: "Secondary School" },
//   { value: "TERTIARY", label: "Tertiary Institution" },
// ];

// export  function SchoolTypeSelect() {
//   return (
//     <Select
//       options={schoolTypes}
//       placeholder="Select school type"
//       isSearchable
//       isClearable
//       classNamePrefix="school-select"
//       menuPlacement="auto"
//     />
//   );
// }


import Select, { type Props as SelectProps } from "react-select";

export interface SelectOption {
  value: string;
  label: string;
}

interface CustomSelectProps extends SelectProps<SelectOption, false> {}

export  function CustomSelect(props: CustomSelectProps) {
  return (
    <Select<SelectOption, false>
      {...props}
      styles={{
        control: (base, state) => ({
          ...base,
          minHeight: "44px",
          borderRadius: "8px",
          borderColor: state.isFocused ? "#d97706" : "#e5e7eb",
          boxShadow: state.isFocused ? "0 0 0 1px #d97706" : "none",
          "&:hover": { borderColor: "#d97706" },
          backgroundColor: "#fff",
          cursor: "pointer",
        }),
        valueContainer: (base) => ({
          ...base,
          padding: "2px 12px",
        }),
        placeholder: (base) => ({
          ...base,
          color: "#94a3b8",
          fontSize: "13px",
        }),
        singleValue: (base) => ({
          ...base,
          color: "#171717",
          fontSize: "13px",
          fontWeight: 500,
        }),
        input: (base) => ({
          ...base,
          color: "#171717",
          fontSize: "13px",
        }),
        dropdownIndicator: (base) => ({
          ...base,
          color: "#64748b",
          "&:hover": { color: "#d97706" },
        }),
        clearIndicator: (base) => ({
          ...base,
          color: "#94a3b8",
          "&:hover": { color: "#d97706" },
        }),
        indicatorSeparator: () => ({ display: "none" }),
        menu: (base) => ({
          ...base,
          borderRadius: "8px",
          overflow: "hidden",
          border: "1px solid #262626",
          boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
          zIndex: 50,
        }),
        menuList: (base) => ({
          ...base,
          padding: "5px",
        }),
        option: (base, state) => ({
          ...base,
          borderRadius: "5px",
          padding: "10px 12px",
          fontSize: "13px",
          cursor: "pointer",
          backgroundColor: state.isSelected
            ? "#171717"
            : state.isFocused
              ? "#fff7ed"
              : "#fff",
          color: state.isSelected ? "#f59e0b" : "#171717",
          "&:active": { backgroundColor: "#fef3c7" },
        }),
      }}
    />
  );
}

// import { Controller, useForm } from "react-hook-form";

// const { control, handleSubmit } = useForm();

// <Controller
//   name="schoolType"
//   control={control}
//   render={({ field }) => (
//     <CustomSelect
//       {...field}
//       options={schoolTypes}
//       onChange={(option) => field.onChange(option?.value)}
//     />
//   )}
// />


  
export const inputClass =
"w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-[#171717] outline-none transition focus:border-amber-600";

export const labelClass =
"mb-1.5 block text-sm font-semibold text-slate-700";


export function ErrorText ({text}:any){
  return (
    <p className="text-red-500 text-sm mt-2 font-bold leading-relaxed animate-bounce">{text}</p>
  )
}


  export const Detail = ({
    label,
    value,
    icon: Icon,
  }: {
    label: string;
    value?: string | null;
    icon: React.ElementType;
  }) => (
    <div className="flex min-w-0 items-start gap-3 py-3">
      <Icon size={17} className="mt-0.5 shrink-0 text-gray-400" />

      <div className="min-w-0">
        <p className="text-[11px] font-medium text-gray-400">{label}</p>
        <p className="mt-0.5 break-words text-sm font-semibold text-[#171717]">
          {value || "Not provided"}
        </p>
      </div>
    </div>
  );

  export const InfoSection = ({
    title,
    icon: Icon,
    children,
  }: {
    title: string;
    icon: React.ElementType;
    children: React.ReactNode;
  }) => (
    <section className="min-w-0">
      <div className="mb-2 flex items-center gap-2 border-b border-gray-100p pb-3">
        <Icon size={17} className="text-blue-700" />
        <h3 className="text-sm font-bold text-blue-500">{title}</h3>
      </div>

      <div className="grid gap-x-8 sm:grid-cols-2">
        {children}
      </div>
    </section>
  );
