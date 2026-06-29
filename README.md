# motto-ui

Shared shadcn/ui component library for the Motto ecosystem. Provides a comprehensive set of UI components built with Radix UI primitives, styled with Tailwind CSS, and exported as a single installable package.

## Installation

### npm

```bash
npm install motto-ui
```

### pnpm

```bash
pnpm add motto-ui
```

### Local / file dependency

```bash
npm install ./path/to/motto-ui
# or
pnpm add file:../motto-ui
```

### Peer Dependencies

motto-ui expects the following peer dependencies in your project:

- `react` >= 18.0.0
- `react-dom` >= 18.0.0
- `tailwindcss` >= 3.0.0
- `lucide-react` >= 0.450.0

Optional peer dependencies (only needed if you use the corresponding components):

| Component | Peer Dependency          |
| --------- | ------------------------ |
| Calendar  | `react-day-picker`       |
| Carousel  | `embla-carousel-react`   |
| Chart     | `recharts`               |
| Command   | `cmdk`                   |
| Drawer    | `vaul`                   |
| Form      | `react-hook-form`        |
| Input OTP | `input-otp`              |
| Resizable | `react-resizable-panels` |

## Tailwind CSS Setup

### Extend the shared Tailwind config

```js
// tailwind.config.ts
import type { Config } from "tailwindcss";
import mottoPreset from "motto-ui/tailwind.config";

const config: Config = {
  presets: [mottoPreset],
  content: [
    // ... your content paths
    "./node_modules/motto-ui/dist/**/*.js",
  ],
  // ... your customizations
};

export default config;
```

### Import shared CSS

```css
/* globals.css */
@import "motto-ui/styles/globals.css";
```

Alternatively, if your build tool supports package imports:

```ts
import "motto-ui/styles/globals.css";
```

## Component Catalog

motto-ui exports the following shadcn/ui components. All are importable from the package root.

### Layout & Navigation

| Component                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Description                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------- |
| `SidebarProvider`, `Sidebar`, `useSidebar`, `SidebarTrigger`, `SidebarContent`, `SidebarHeader`, `SidebarFooter`, `SidebarGroup`, `SidebarGroupLabel`, `SidebarGroupContent`, `SidebarGroupAction`, `SidebarMenu`, `SidebarMenuItem`, `SidebarMenuButton`, `SidebarMenuSub`, `SidebarMenuSubItem`, `SidebarMenuSubButton`, `SidebarMenuAction`, `SidebarMenuBadge`, `SidebarMenuSkeleton`, `SidebarRail`, `SidebarSeparator`, `SidebarInput`, `SidebarInset` | Full-featured collapsible sidebar with mobile support |
| `Breadcrumb`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`, `BreadcrumbSeparator`, `BreadcrumbEllipsis`                                                                                                                                                                                                                                                                                                                            | Breadcrumb navigation                                 |
| `Pagination`, `PaginationContent`, `PaginationItem`, `PaginationLink`, `PaginationPrevious`, `PaginationNext`, `PaginationEllipsis`                                                                                                                                                                                                                                                                                                                          | Pagination controls                                   |
| `NavigationMenu`, `NavigationMenuList`, `NavigationMenuItem`, `NavigationMenuTrigger`, `NavigationMenuContent`, `NavigationMenuLink`, `NavigationMenuIndicator`, `NavigationMenuViewport`                                                                                                                                                                                                                                                                    | Site navigation menus                                 |
| `ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle`                                                                                                                                                                                                                                                                                                                                                                                                   | Resizable split panels                                |
| `Separator`                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Visual dividers                                       |
| `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`                                                                                                                                                                                                                                                                                                                                                                                                             | Tabbed interfaces                                     |

### Data Display

| Component                                                                                                  | Description                   |
| ---------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent`                                       | Expandable accordion sections |
| `Avatar`, `AvatarImage`, `AvatarFallback`                                                                  | User avatars with fallback    |
| `Badge`, `badgeVariants`                                                                                   | Status badges / labels        |
| `Card`, `CardHeader`, `CardFooter`, `CardTitle`, `CardDescription`, `CardContent`                          | Content cards                 |
| `Carousel`, `CarouselContent`, `CarouselItem`, `CarouselNext`, `CarouselPrevious`                          | Image / content carousels     |
| `ChartContainer`, `ChartTooltip`, `ChartTooltipContent`, `ChartLegend`, `ChartLegendContent`, `ChartStyle` | Recharts chart wrappers       |
| `Collapsible`, `CollapsibleTrigger`, `CollapsibleContent`                                                  | Collapsible sections          |
| `Skeleton`                                                                                                 | Loading placeholders          |
| `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableHead`, `TableRow`, `TableCell`, `TableCaption`   | Data tables                   |

### Forms & Inputs

| Component                                                                                                                                                                  | Description                      |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| `Button`, `buttonVariants`                                                                                                                                                 | Buttons with variant support     |
| `Calendar`                                                                                                                                                                 | Date picker calendar             |
| `Checkbox`                                                                                                                                                                 | Checkbox input                   |
| `Command`, `CommandDialog`, `CommandInput`, `CommandList`, `CommandEmpty`, `CommandGroup`, `CommandItem`, `CommandShortcut`, `CommandSeparator`                            | Command palettes / autocomplete  |
| `Form`, `FormField`, `FormItem`, `FormLabel`, `FormControl`, `FormDescription`, `FormMessage`                                                                              | Form layout with react-hook-form |
| `Input`                                                                                                                                                                    | Text input                       |
| `InputOTP`, `InputOTPGroup`, `InputOTPSlot`, `InputOTPSeparator`                                                                                                           | One-time password input          |
| `Label`                                                                                                                                                                    | Form labels                      |
| `RadioGroup`, `RadioGroupItem`                                                                                                                                             | Radio button groups              |
| `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectGroup`, `SelectLabel`, `SelectItem`, `SelectSeparator`, `SelectScrollUpButton`, `SelectScrollDownButton` | Select dropdowns                 |
| `Slider`                                                                                                                                                                   | Range sliders                    |
| `Switch`                                                                                                                                                                   | Toggle switches                  |
| `Textarea`                                                                                                                                                                 | Multi-line text input            |
| `Toggle`, `toggleVariants`                                                                                                                                                 | Toggle buttons                   |
| `ToggleGroup`, `ToggleGroupItem`                                                                                                                                           | Toggle button groups             |

### Overlays & Dialogs

| Component                                                                                                                                                                                                                                                                                                                                               | Description               |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `AlertDialog`, `AlertDialogTrigger`, `AlertDialogContent`, `AlertDialogHeader`, `AlertDialogFooter`, `AlertDialogTitle`, `AlertDialogDescription`, `AlertDialogAction`, `AlertDialogCancel`, `AlertDialogOverlay`, `AlertDialogPortal`                                                                                                                  | Confirmation dialogs      |
| `Alert`, `AlertTitle`, `AlertDescription`                                                                                                                                                                                                                                                                                                               | Alert banners             |
| `ContextMenu`, `ContextMenuTrigger`, `ContextMenuContent`, `ContextMenuItem`, `ContextMenuCheckboxItem`, `ContextMenuRadioItem`, `ContextMenuLabel`, `ContextMenuSeparator`, `ContextMenuShortcut`, `ContextMenuSub`, `ContextMenuSubTrigger`, `ContextMenuSubContent`, `ContextMenuGroup`, `ContextMenuRadioGroup`, `ContextMenuPortal`                | Right-click context menus |
| `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogFooter`, `DialogTitle`, `DialogDescription`, `DialogClose`, `DialogOverlay`, `DialogPortal`                                                                                                                                                                                          | Modal dialogs             |
| `Drawer`, `DrawerTrigger`, `DrawerContent`, `DrawerHeader`, `DrawerFooter`, `DrawerTitle`, `DrawerDescription`, `DrawerClose`, `DrawerOverlay`, `DrawerPortal`                                                                                                                                                                                          | Slide-in drawers          |
| `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuCheckboxItem`, `DropdownMenuRadioItem`, `DropdownMenuLabel`, `DropdownMenuSeparator`, `DropdownMenuShortcut`, `DropdownMenuGroup`, `DropdownMenuRadioGroup`, `DropdownMenuSub`, `DropdownMenuSubTrigger`, `DropdownMenuSubContent`, `DropdownMenuPortal` | Dropdown menus            |
| `HoverCard`, `HoverCardTrigger`, `HoverCardContent`                                                                                                                                                                                                                                                                                                     | Hover-activated cards     |
| `Menubar`, `MenubarMenu`, `MenubarTrigger`, `MenubarContent`, `MenubarItem`, `MenubarCheckboxItem`, `MenubarRadioItem`, `MenubarLabel`, `MenubarSeparator`, `MenubarShortcut`, `MenubarSub`, `MenubarSubTrigger`, `MenubarSubContent`, `MenubarGroup`, `MenubarRadioGroup`, `MenubarPortal`                                                             | Application menu bars     |
| `Popover`, `PopoverTrigger`, `PopoverContent`                                                                                                                                                                                                                                                                                                           | Popover panels            |
| `Progress`                                                                                                                                                                                                                                                                                                                                              | Progress bars             |
| `Sheet`, `SheetTrigger`, `SheetContent`, `SheetHeader`, `SheetFooter`, `SheetTitle`, `SheetDescription`, `SheetClose`, `SheetOverlay`, `SheetPortal`                                                                                                                                                                                                    | Slide-out sheets          |
| `Tooltip`, `TooltipProvider`, `TooltipTrigger`, `TooltipContent`                                                                                                                                                                                                                                                                                        | Tooltips                  |

### Feedback

| Component                                                                                                | Description                   |
| -------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `Toast`, `ToastProvider`, `ToastViewport`, `ToastTitle`, `ToastDescription`, `ToastClose`, `ToastAction` | Toast notifications           |
| `Toaster`                                                                                                | Pre-configured toast renderer |

### Utility

| Export              | Description                                               |
| ------------------- | --------------------------------------------------------- |
| `cn`                | Class name merger combining `clsx` and `tailwind-merge`   |
| `useIsMobile`       | Hook that returns `true` on viewports narrower than 768px |
| `useToast`, `toast` | Toast notification hook and imperative API                |
| `AspectRatio`       | Fixed aspect ratio container                              |

## Usage Examples

### Basic Component Usage

```tsx
import { Button } from "motto-ui";

function MyPage() {
  return (
    <Button variant="default" size="lg">
      Click me
    </Button>
  );
}
```

### Class Name Merging

```tsx
import { cn } from "motto-ui";

function MyComponent({ className }: { className?: string }) {
  return <div className={cn("base-styles px-4 py-2", className)}>Content</div>;
}
```

### Sidebar Layout

```tsx
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  useSidebar,
} from "motto-ui";

function App() {
  return (
    <SidebarProvider defaultOpen={true}>
      <Sidebar>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Navigation</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton isActive>Dashboard</SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton>Settings</SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <main>
        <SidebarTrigger />
        <PageContent />
      </main>
    </SidebarProvider>
  );
}
```

### Form with Validation

```tsx
import { useForm } from "react-hook-form";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  Input,
  Button,
} from "motto-ui";

function SignUpForm() {
  const form = useForm();

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(console.log)}>
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="you@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Sign Up</Button>
      </form>
    </Form>
  );
}
```

### Toast Notifications

```tsx
import { Toaster, useToast } from "motto-ui";

function MyApp() {
  const { toast } = useToast();

  return (
    <>
      <button
        onClick={() =>
          toast({ title: "Success!", description: "Action completed." })
        }
      >
        Show Toast
      </button>
      <Toaster />
    </>
  );
}
```

## Development

```bash
# Install dependencies
npm install

# Type check
npm run check

# Run tests
npm test

# Lint
npm run lint

# Build (produces dist/)
npm run build
```

## License

MIT
