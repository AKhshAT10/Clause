'use client'
import React from 'react'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import Image from 'next/image';
import { CompassIcon, GalleryHorizontalEnd, LogIn, Search } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';

const MenuOptions = [
  {
    title: 'Home',
    icon: Search,
    path:'/'
  },
  {
    title: 'Discover',
    icon: CompassIcon,
    path:'/discover'
  },
  {
    title: 'Library',
    icon: GalleryHorizontalEnd,
    path:'/library'
  },
  {
    title: 'Sign In',
    icon: LogIn,
    path:'#'
  },
]

function AppSideBar(){
    
    const path = usePathname();
    return (
    <Sidebar>
      <SidebarHeader className='bg-accent flex items center py-5'>
         <Image src={'/legal-svgrepo-com.svg'} alt='logo' width={90} height={100}/>
        </SidebarHeader>
      <SidebarContent className='bg-accent'>
      <SidebarGroup >

        <SidebarContent>
           <SidebarMenu>
  {MenuOptions.map((menu, index) => (
    <SidebarMenuItem key={index}>
      <SidebarMenuButton asChild className={`p-5 py-6 hover:bg-transparent hover:font-bold ${path?.includes(menu.path)&&'font-bold'}`}>
        <a href={menu.path} className=''>
          <menu.icon className='h-8 w-8' />
          <span className='text-lg'>{menu.title}</span>
        </a>
      </SidebarMenuButton>
    </SidebarMenuItem>
  ))}
         </SidebarMenu>

         <Button className={'rounded-full mx-4 mt-4'}>Sign Up</Button>
        </SidebarContent>
          </SidebarGroup>
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter className='bg-accent'>
         <div className='p-3'>
          <h2 className='text-gray-500'>Try now</h2>
          <p className='text-gray-400'>No need to upgrade , this is free and open-source!</p>
          <Button variant={'secondary'} className={'text-gray-500'}>Learn More</Button>
         </div>
      </SidebarFooter>
    </Sidebar>
    )
}

export default AppSideBar;