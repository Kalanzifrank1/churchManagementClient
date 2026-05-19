import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarHeader,
    SidebarMenu,
    SidebarTrigger,
} from "@/components/ui/sidebar"
import Link from "next/link"

/*
    Structure#
        SidebarProvider — Handles collapsible state and provides sidebar context to child components.
        Sidebar — The main collapsible sidebar panel.
        SidebarHeader — Sticky at the top; use for branding, titles, or workspace switchers.
        SidebarFooter — Sticky at the bottom; use for user menus, settings, or actions.
        SidebarContent — Scrollable region between the header and footer.
        SidebarGroup — Groups related navigation with optional label, action, and content areas.
        SidebarMenu / SidebarMenuItem — Menu structure for links, badges, actions, and nested submenus.
        SidebarRail — Resize handle for adjusting sidebar width when applicable.
        SidebarInset — Wraps main content when using the inset variant.
        SidebarTrigger — Control that toggles the sidebar open or collapsed.
*/

function SideBar() {


    return (
        <Sidebar>
            <SidebarHeader>Side Bar</SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarMenu>
                        <Link href={"###"}>services</Link>
                        <Link href={"###"}>bargers</Link>
                        <Link href={"###"}>trash</Link>
                    </SidebarMenu>
                </SidebarGroup>
                <SidebarGroup />
            </SidebarContent>
            <SidebarFooter>
                <SidebarMenu>
                    <Link href={"###"}>Footer</Link>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    )
}

export default SideBar