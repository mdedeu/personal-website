import React from "react"
import { Flex, Link, Text} from "@chakra-ui/react"
const linkHoverStyle = {
    textDecoration: "none",
    transform: "scale(1.2)"
}
export function Navbar(){
    return (
        <Flex as="nav" aria-label="Primary" alignItems='center'  justify='space-between' gap={{ base:4, md:20 }}  p={4} h="10vh" mx="auto">
            <Link  href="#experience" px={3} py={2} minW="48px" minH="48px"
                   _hover={linkHoverStyle}>
                <Text fontSize="lg" fontWeight="semibold">Experience</Text>
            </Link>
            <Link  href="#education" px={3} py={2} minW="48px" minH="48px" _hover={linkHoverStyle}>
                <Text fontSize="lg" fontWeight="semibold">Education</Text>
            </Link>
            <Link   href="mailto:dedeumarcos@gmail.com" px={3} py={2} minW="48px" minH="48px"  _hover={linkHoverStyle}>
                <Text fontSize="lg" fontWeight="semibold">Contact</Text>
            </Link>
        </Flex>
    )
}