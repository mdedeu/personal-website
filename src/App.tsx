import * as React from "react"
import {
    ChakraProvider,
    Text,
    Button,
    Flex,
    ButtonGroup,
    Heading,
    Wrap,
    WrapItem, Badge, VStack, Box,
} from "@chakra-ui/react"
import theme from "./Theme"
import {MiddleText} from './components/MiddleText';
import LazySection from "./components/LazySection";

const RetroCard = React.lazy(() => import("./components/RetroCard"));
const EducationTimeline = React.lazy(() => import("./components/EducationTimeline"));
const Experience = React.lazy(() => import("./components/Experience"));
const SocialIcons = React.lazy(() => import("./components/SocialIcons"));


export const App = () => {

    return (

        <ChakraProvider theme={theme}>
            <main>
                <header>
                    <Flex direction="column" height="90vh" justifyContent="center">
                        <Flex direction="column" justify="center" align="center" mx="auto" mt={"20%"}>
                            <MiddleText/>
                        </Flex>

        


                <VStack spacing={4} mt={{ base:'1rem', md:'2rem'}}>
                    <Text fontSize="lg" fontWeight="bold" color="cyan.400">
                        📍 Remote - Buenos Aires, Argentina
                    </Text>
                    <ButtonGroup alignItems="center" spacing={4}>
                        <Button as="a" href="mailto:dedeumarcos@gmail.com" size="lg" px={6}>
                            Email me
                        </Button>
                        <Button as="a" href="/cv.pdf" download="Dedeu_CV.pdf" colorScheme={"cyan"} size="lg" px={6}>
                            Download my CV
                        </Button>
                    </ButtonGroup>
                </VStack>
                    </Flex>
                </header>
                
                <LazySection minHeight={200}>
                    <section id="experience" aria-labelledby="experience-heading">
                        <Flex justify={"center"} mt={"5%"} align={"center"} direction={"column"} mx={"20%"}>
                            <Heading id="experience-heading" size={"3xl"} as="h2">Experience</Heading>
                            <React.Suspense fallback={null}>
                                <Experience/>
                            </React.Suspense>
                        </Flex>
                    </section>
                </LazySection>
                
                <LazySection minHeight={200}>
                    <section id="education" aria-labelledby="education-heading">
                        <Flex justify={"center"} mt={"5%"} align={"center"} direction={"column"} mx={"20%"}>
                            <Heading id="education-heading" size={"3xl"} as="h2">Education</Heading>
                            <React.Suspense fallback={null}>
                                <EducationTimeline/>
                            </React.Suspense>
                        </Flex>
                    </section>
                </LazySection>
           

                <LazySection minHeight={200}>
                    <section id="articles" aria-labelledby="articles-heading">
                        <Flex justify={"center"} mt={"5%"} align={"center"} direction={"column"} mx={"20%"}>
                            <Heading id="articles-heading" size={"3xl"} as="h2">Articles</Heading>
                <VStack spacing={6} mt={4} align="stretch">
                    <Box p={6} borderWidth={1} borderRadius="md" borderColor="gray.600">
                        <Heading as="h3" size="lg" mb={2}>
                            <a href="https://open.substack.com/pub/marcosdedeu/p/you-containerized-your-app-now-its" target="_blank" rel="noopener noreferrer" style={{textDecoration: 'underline'}}>
                                You Containerized Your App, Now It's Time to Orchestrate It
                            </a>
                        </Heading>
                        <Text>An in-depth exploration of container orchestration and application development best practices.</Text>
                    </Box>
                    <Box p={6} borderWidth={1} borderRadius="md" borderColor="gray.600">
                        <Heading as="h3" size="lg" mb={2}>
                            <a href="https://open.substack.com/pub/marcosdedeu/p/docker-explained-finally-understand" target="_blank" rel="noopener noreferrer" style={{textDecoration: 'underline'}}>
                                Docker Explained: Finally Understand Containers
                            </a>
                        </Heading>
                        <Text>A comprehensive guide to understanding Docker and containerization technology.</Text>
                    </Box>
                                </VStack>
                            </Flex>
                    </section>
                </LazySection>

                <LazySection minHeight={300}>
                    <section id="projects" aria-labelledby="projects-heading">
                        <Flex justify={"center"} align={"center"} mt={["6%", "10%"]} mx={"20%"}>
                            <Heading id="projects-heading" size={"3xl"} as="h2">Featured Projects</Heading>
                        </Flex>

                <Wrap justify={"center"} mt={"3%"} align={"stretch"} mx={"4%"} spacing={8} padding={"2%"}>
                    <WrapItem>
                        <React.Suspense fallback={null}>
                        <RetroCard
                        title="Cryptocurrency P2P Marketplace"
                        description="A full-stack P2P cryptocurrency marketplace enabling secure cash transactions. Built with React, Node.js, PostgreSQL, and integrated with blockchain APIs for real-time crypto pricing."
                        imageUrl="/images/criptuki.png"
                        techStack={["React", "Node.js", "PostgreSQL", "Express.js", "Blockchain APIs"]}
                        />
                        </React.Suspense>
                    </WrapItem>
                    <WrapItem>
                        <React.Suspense fallback={null}>
                        <RetroCard
                        title="Custom OS"
                        description="A custom operating system built from scratch for x64 architecture. Features kernel development, memory management, process scheduling, and system calls implementation."
                        imageUrl="/images/os.png"
                        techStack={["C", "Assembly", "x64 Architecture", "Kernel Development", "System Programming"]}
                        />
                        </React.Suspense>
                    </WrapItem>
                    <WrapItem>
                        <React.Suspense fallback={null}>
                        <RetroCard
                        title="Social Crowdfunding Platform"
                        description="A comprehensive crowdfunding platform designed for student organizations. Features payment processing, campaign management, social sharing, and analytics dashboard."
                        imageUrl="/images/alumnistarter.png"
                        techStack={["React", "Spring Boot", "PostgreSQL", "Stripe API", "JWT Auth"]}
                        />
                        </React.Suspense>
                    </WrapItem>
                    <WrapItem>
                        <React.Suspense fallback={null}>
                        <RetroCard
                        title="SOCKS5 Proxy Server"
                        description="High-performance SOCKS5 proxy server implemented in C following RFC1928 specification. Supports TCP/UDP relay, authentication methods, and connection multiplexing."
                        imageUrl="/images/socks5.png"
                        githubUrl="https://github.com/mdedeu/socks5-proxy"
                        techStack={["C", "Network Programming", "Socket API", "RFC1928", "Multithreading"]}
                        />
                        </React.Suspense>
                    </WrapItem>
                    <WrapItem>
                        <React.Suspense fallback={null}>
                        <RetroCard
                        title="Training Mobile & Web App"
                        description="Cross-platform fitness training application with workout tracking, progress analytics, and social features. Synchronized data between mobile and web platforms."
                        imageUrl="/images/entrenapp.png"
                        githubUrl="https://github.com/mdedeu/entrenapp"
                        techStack={["React", "Android Java", "REST APIs", "SQLite", "Firebase"]}
                        />
                        </React.Suspense>
                    </WrapItem>
                    <WrapItem>
                        <React.Suspense fallback={null}>
                        <RetroCard
                        title="TreeLang Compiler"
                        description="A domain-specific language and compiler for creating and manipulating tree data structures. Features lexical analysis, parsing, semantic analysis, and code generation."
                        imageUrl="/images/tree.png"
                        githubUrl="https://github.com/mdedeu/treelang"
                        techStack={["Flex", "Bison", "C", "Compiler Design", "Language Theory"]}
                        />
                        </React.Suspense>
                    </WrapItem>
                    </Wrap>
                    </section>
                </LazySection>

                <LazySection minHeight={200}>
                    <section id="skills" aria-labelledby="skills-heading">
                        <Flex justify={"center"} align={"center"} mt={["6%", "10%"]}>
                            <Heading id="skills-heading" size={"3xl"} as="h2">Skills</Heading>
                        </Flex>

            <VStack spacing={8} mt={"3%"} mx={"10%"}>
                {/* Cloud & Infrastructure */}
                <Box w="100%">
                    <Heading as="h3" size="lg" mb={4} color="blue.400">Cloud & Infrastructure</Heading>
                    <Wrap justify="center" spacing={3}>
                        <Badge fontSize='1rem' colorScheme={"blue"} variant="solid">Google Cloud Platform</Badge>
                        <Badge fontSize='1rem' colorScheme={"blue"} variant="solid">AWS</Badge>
                        <Badge fontSize='1rem' colorScheme={"blue"}>Docker</Badge>
                        <Badge fontSize='1rem' colorScheme={"blue"}>Kubernetes</Badge>
                        <Badge fontSize='1rem' colorScheme={"blue"}>Terraform</Badge>
                        <Badge fontSize='1rem' colorScheme={"blue"}>Jenkins</Badge>
                        <Badge fontSize='1rem' colorScheme={"blue"}>CI/CD</Badge>
                        <Badge fontSize='1rem' colorScheme={"blue"}>Microservices</Badge>
                    </Wrap>
                </Box>

                {/* Backend Development */}
                <Box w="100%">
                    <Heading as="h3" size="lg" mb={4} color="green.400">Backend Development</Heading>
                    <Wrap justify="center" spacing={3}>
                        <Badge fontSize='1rem' colorScheme={"green"} variant="solid">Node.js</Badge>
                        <Badge fontSize='1rem' colorScheme={"green"} variant="solid">TypeScript</Badge>
                        <Badge fontSize='1rem' colorScheme={"green"}>RESTful APIs</Badge>
                        <Badge fontSize='1rem' colorScheme={"green"}>GraphQL</Badge>
                        <Badge fontSize='1rem' colorScheme={"green"}>Java</Badge>
                        <Badge fontSize='1rem' colorScheme={"green"}>Python</Badge>
                        <Badge fontSize='1rem' colorScheme={"green"}>Express.js</Badge>
                        <Badge fontSize='1rem' colorScheme={"green"}>Distributed Systems</Badge>
                    </Wrap>
                </Box>

                {/* Databases & Storage */}
                <Box w="100%">
                    <Heading as="h3" size="lg" mb={4} color="purple.400">Databases & Storage</Heading>
                    <Wrap justify="center" spacing={3}>
                        <Badge fontSize='1rem' colorScheme={"purple"} variant="solid">PostgreSQL</Badge>
                        <Badge fontSize='1rem' colorScheme={"purple"}>MongoDB</Badge>
                        <Badge fontSize='1rem' colorScheme={"purple"}>Redis</Badge>
                        <Badge fontSize='1rem' colorScheme={"purple"}>BigQuery</Badge>
                        <Badge fontSize='1rem' colorScheme={"purple"}>Cloud SQL</Badge>
                        <Badge fontSize='1rem' colorScheme={"purple"}>Database Design</Badge>
                    </Wrap>
                </Box>

                {/* Monitoring & DevOps */}
                <Box w="100%">
                    <Heading as="h3" size="lg" mb={4} color="orange.400">Monitoring & DevOps</Heading>
                    <Wrap justify="center" spacing={3}>
                        <Badge fontSize='1rem' colorScheme={"orange"}>Grafana</Badge>
                        <Badge fontSize='1rem' colorScheme={"orange"}>Prometheus</Badge>
                        <Badge fontSize='1rem' colorScheme={"orange"}>Sentry</Badge>
                        <Badge fontSize='1rem' colorScheme={"orange"}>Cloud Monitoring</Badge>
                        <Badge fontSize='1rem' colorScheme={"orange"}>Git</Badge>
                        <Badge fontSize='1rem' colorScheme={"orange"}>GitHub Actions</Badge>
                    </Wrap>
                </Box>

                {/* AI & Machine Learning */}
                <Box w="100%">
                    <Heading as="h3" size="lg" mb={4} color="pink.400">AI & Machine Learning</Heading>
                    <Wrap justify="center" spacing={3}>
                        <Badge fontSize='1rem' colorScheme={"pink"}>Machine Learning</Badge>
                        <Badge fontSize='1rem' colorScheme={"pink"}>Text Embeddings</Badge>
                        <Badge fontSize='1rem' colorScheme={"pink"}>Named Entity Recognition</Badge>
                        <Badge fontSize='1rem' colorScheme={"pink"}>Natural Language Processing</Badge>
                        <Badge fontSize='1rem' colorScheme={"pink"}>TensorFlow</Badge>
                    </Wrap>
                </Box>

                {/* Leadership & Soft Skills */}
                <Box w="100%">
                    <Heading as="h3" size="lg" mb={4} color="teal.400">Leadership & Soft Skills</Heading>
                    <Wrap justify="center" spacing={3}>
                        <Badge fontSize='1rem' colorScheme={"teal"}>Technical Leadership</Badge>
                        <Badge fontSize='1rem' colorScheme={"teal"}>Team Management</Badge>
                        <Badge fontSize='1rem' colorScheme={"teal"}>System Architecture</Badge>
                        <Badge fontSize='1rem' colorScheme={"teal"}>Code Review</Badge>
                        <Badge fontSize='1rem' colorScheme={"teal"}>Mentoring</Badge>
                        <Badge fontSize='1rem' colorScheme={"teal"}>Cross-functional Collaboration</Badge>
                        <Badge fontSize='1rem' colorScheme={"teal"}>Open Source</Badge>
                    </Wrap>
                </Box>
                        </VStack>
                    </section>
                </LazySection>

                <LazySection minHeight={200}>
                    <section id="certifications" aria-labelledby="certifications-heading">
                        <Flex justify={"center"} align={"center"} mt={["6%", "10%"]}>
                            <Heading id="certifications-heading" size={"3xl"} as="h2">Certifications</Heading>
                        </Flex>

            <Wrap mt={"3%"} justify={"center"} align={"center"} mx={"20%"} spacing={10}>
                <WrapItem>
                    <Box p={6} borderWidth={1} borderRadius="lg" borderColor="whiteAlpha.300" bg="whiteAlpha.100">
                        <VStack spacing={5} align="center">
                            <Heading as="h3" size="lg" color="cyan.400">Google Cloud Professional</Heading>
                            <Heading as="h4" size="md" color="gray.200">Cloud Architect</Heading>
                            <Text fontSize="sm" color="gray.300">Advanced certification for designing and managing Google Cloud solutions</Text>
                        </VStack>
                    </Box>
                </WrapItem>
                <WrapItem>
                    <Box p={6} borderWidth={1} borderRadius="lg" borderColor="whiteAlpha.300" bg="whiteAlpha.100">
                        <VStack spacing={3} align="center">
                            <Heading as="h3" size="lg" color="cyan.400">Google Cloud Associate</Heading>
                            <Heading as="h4" size="md" color="gray.200">Cloud Engineer</Heading>
                            <Text fontSize="sm" color="gray.300">Foundational certification for Google Cloud infrastructure and services</Text>
                        </VStack>
                    </Box>
                </WrapItem>
                        </Wrap>
                    </section>
                </LazySection>
                
                <footer>
                    <Flex direction="column" gap={8} my={10} justify="center" align="center" mx={"auto"}>
                        <Heading size="md" mx="auto">Connect with me</Heading>
                        <Flex m="auto" gap={8}>
                            <React.Suspense fallback={null}>
                                <SocialIcons />
                            </React.Suspense>
                        </Flex>
                    </Flex>
                </footer>
            </main>
        </ChakraProvider>
    )
}
