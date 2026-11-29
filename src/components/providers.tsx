import Preloader from "./preloader";
import { Toaster } from "./ui/toaster";
import { TooltipProvider } from "./ui/tooltip";
import MotionPreferences from "./motion-preferences";

export const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <MotionPreferences>
      <Preloader>
        <TooltipProvider>{children}</TooltipProvider>
        <Toaster />
      </Preloader>
    </MotionPreferences>
  );
};
