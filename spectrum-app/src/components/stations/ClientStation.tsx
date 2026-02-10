import { useIsMobile } from "../../hooks/useIsMobile";
import { DesktopClientLayout } from "./client/DesktopClientLayout";
import { MobileClientLayout } from "./client/MobileClientLayout";

export function ClientStation() {
    const isMobile = useIsMobile();
    return isMobile ? <MobileClientLayout /> : <DesktopClientLayout />;
}
