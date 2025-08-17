import React from "react";
import {Box, Heading, Stack, Text, Image, Badge, Wrap, Link, HStack} from "@chakra-ui/react";
import {FaGithub} from "react-icons/fa";

interface RetroCardProps {
    title: string;
    description: string;
    imageUrl: string;
    githubUrl?: string;
    techStack?: string[];
}

const RetroCard = ({ title, description, imageUrl, githubUrl, techStack }:RetroCardProps) => {
    return (
        <Box
            w="sm"
            minH="xl"
            borderWidth={1}
            borderRadius="lg"
            overflow="hidden"
            boxShadow="lg"
            _hover={{
                transform: "scale(1.05)",
                transition: "all 0.3s ease-in-out",
            }}
            padding={"5%"}
            display="flex"
            flexDirection="column"
        >
            <Image
                src={imageUrl}
                alt={title}
                width={400}
                height={200}
                loading="lazy"
                decoding="async"
                sizes="(max-width: 480px) 90vw, 400px"
                style={{ width: '100%', height: 'auto' }}
            />

            <Box p={6}>
                <Stack spacing={3}>
                    <HStack justify="space-between" align="start">
                        <Heading as="h3" color={"cyan.500"} size="xl" fontFamily="'Jersey 10', sans-serif" flex={1}>
                            {title}
                        </Heading>
                        {githubUrl && (
                            <Link href={githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${title} on GitHub`} title="GitHub" style={{padding: '12px', display: 'inline-flex'}}>
                                <FaGithub size="1.5em" color="gray.400"/>
                            </Link>
                        )}
                    </HStack>
                    <Text>{description}</Text>
                    {techStack && (
                        <Wrap spacing={2}>
                            {techStack.map((tech, index) => (
                                <Badge key={index} colorScheme="blue" fontSize="xs">
                                    {tech}
                                </Badge>
                            ))}
                        </Wrap>
                    )}
                </Stack>
            </Box>
        </Box>
    );
};
export default RetroCard;