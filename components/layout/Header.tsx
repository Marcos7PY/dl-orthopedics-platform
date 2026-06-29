// Header superior fijo con información del consultorio y doctor
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

interface HeaderProps {
  tituloPagina: string;
}

export function Header({ tituloPagina }: HeaderProps) {
  return (
    <header className="h-16 flex items-center justify-between px-6 bg-white border-b border-slate-200 sticky top-0 z-10">
      {/* Nombre del consultorio / título de la página */}
      <div>
        <p className="text-sm text-slate-500 font-medium">
          DL Orthopedics — Centro de Traumatología
        </p>
        <h1 className="text-base font-semibold text-slate-900">{tituloPagina}</h1>
      </div>

      {/* Perfil del doctor */}
      <div className="flex items-center gap-3">
        <div className="text-right hidden sm:block">
          <p className="text-sm font-semibold text-slate-900">Dr. López</p>
          <p className="text-xs text-slate-500">Traumatólogo</p>
        </div>
        <div className="relative">
          <Avatar className="size-9">
            <AvatarFallback className="bg-blue-800 text-white text-sm font-semibold">
              DL
            </AvatarFallback>
          </Avatar>
          {/* Badge "En línea" en verde */}
          <Badge className="absolute -bottom-1 -right-1 px-1.5 py-0 text-[10px] bg-emerald-700 text-white border-0 leading-tight rounded-full">
            En línea
          </Badge>
        </div>
      </div>
    </header>
  );
}
