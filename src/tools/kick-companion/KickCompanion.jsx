import {
  Box,
  Flex,
  Text,
  Icon,
  Input,
  Button,
  VStack,
  HStack,
  useBreakpointValue,
  IconButton
} from '@chakra-ui/react';
import { useState } from 'react';
import {
  Settings,
  ChevronUp,
  DollarSign,
  Tv,
  MessageSquare,
  Plus,
  Trash2,
  Copy,
  ExternalLink
} from 'lucide-react';
import { toast } from 'sonner';

export default function KickCompanion({ toolSelector }) {
  const isMobile = useBreakpointValue({ base: true, lg: false });
  const [mobileControlsOpen, setMobileControlsOpen] = useState(false);

  // --- Revenue Calculator State ---
  const [subsT1, setSubsT1] = useState(0);
  const [subsT2, setSubsT2] = useState(0);
  const [subsT3, setSubsT3] = useState(0);

  const calculateRevenue = () => {
    const t1Rev = subsT1 * 4.99 * 0.95;
    const t2Rev = subsT2 * 9.99 * 0.95;
    const t3Rev = subsT3 * 29.99 * 0.95;
    return (t1Rev + t2Rev + t3Rev).toFixed(2);
  };

  // --- Multi-Viewer State ---
  const [username, setUsername] = useState('');
  const [windowCount, setWindowCount] = useState(1);

  const openWindows = () => {
    if (!username) {
      toast.error('Please enter a Kick username');
      return;
    }
    const url = `https://kick.com/${username}`;
    const count = Math.min(Math.max(windowCount, 1), 10);
    for (let i = 0; i < count; i++) {
      window.open(url, '_blank');
    }
    toast.success(`Opened ${count} windows for ${username}`);
  };

  // --- Chat Presets State ---
  const [presets, setPresets] = useState([
    { id: 1, text: 'GG!' },
    { id: 2, text: 'Nice play!' },
    { id: 3, text: 'Hello everyone!' }
  ]);
  const [newPreset, setNewPreset] = useState('');

  const addPreset = () => {
    if (!newPreset.trim()) return;
    setPresets([...presets, { id: Date.now(), text: newPreset }]);
    setNewPreset('');
  };

  const removePreset = (id) => {
    setPresets(presets.filter((p) => p.id !== id));
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!');
  };

  return (
    <Flex
      h="100%"
      w="100%"
      gap={{ base: 0, lg: 4 }}
      direction={{ base: 'column', lg: 'row' }}
      position="relative"
      overflow="hidden"
    >
      {/* Sidebar Controls */}
      <Box
        w="280px"
        flexShrink={0}
        h="100%"
        overflowY="auto"
        display={{ base: 'none', lg: 'flex' }}
        flexDirection="column"
        bg="#0D0716"
        p={4}
        borderRight="1px solid #271E37"
        css={{
          '&::-webkit-scrollbar': { display: 'none' },
          scrollbarWidth: 'none'
        }}
      >
        {toolSelector && <Box mb={6}>{toolSelector}</Box>}

        <VStack align="stretch" gap={6}>
          {/* Revenue Calculator Section */}
          <Box>
            <HStack mb={3} gap={2} color="#B19EEF">
              <Icon as={DollarSign} boxSize={4} />
              <Text fontSize="14px" fontWeight="bold">Revenue Calculator (95/5)</Text>
            </HStack>
            <VStack align="stretch" gap={3}>
              <Box>
                <Text fontSize="12px" color="#988BC7" mb={1}>Tier 1 Subs ($4.99)</Text>
                <Input
                  size="sm"
                  type="number"
                  value={subsT1}
                  onChange={(e) => setSubsT1(Number(e.target.value))}
                  bg="#170D27"
                  borderColor="#271E37"
                  color="white"
                  _hover={{ borderColor: '#392e4e' }}
                  _focus={{ borderColor: '#5227FF', boxShadow: 'none' }}
                />
              </Box>
              <Box>
                <Text fontSize="12px" color="#988BC7" mb={1}>Tier 2 Subs ($9.99)</Text>
                <Input
                  size="sm"
                  type="number"
                  value={subsT2}
                  onChange={(e) => setSubsT2(Number(e.target.value))}
                  bg="#170D27"
                  borderColor="#271E37"
                  color="white"
                  _hover={{ borderColor: '#392e4e' }}
                  _focus={{ borderColor: '#5227FF', boxShadow: 'none' }}
                />
              </Box>
              <Box>
                <Text fontSize="12px" color="#988BC7" mb={1}>Tier 3 Subs ($29.99)</Text>
                <Input
                  size="sm"
                  type="number"
                  value={subsT3}
                  onChange={(e) => setSubsT3(Number(e.target.value))}
                  bg="#170D27"
                  borderColor="#271E37"
                  color="white"
                  _hover={{ borderColor: '#392e4e' }}
                  _focus={{ borderColor: '#5227FF', boxShadow: 'none' }}
                />
              </Box>
              <Box bg="rgba(82, 39, 255, 0.1)" p={3} borderRadius="12px" border="1px solid rgba(82, 39, 255, 0.3)">
                <Text fontSize="11px" color="#B19EEF" textTransform="uppercase" letterSpacing="0.5px" mb={1}>
                  Estimated Monthly Revenue
                </Text>
                <Text fontSize="20px" fontWeight="bold" color="white">${calculateRevenue()}</Text>
              </Box>
            </VStack>
          </Box>

          <Box h="1px" bg="#271E37" />

          {/* Multi-Viewer Section */}
          <Box>
            <HStack mb={3} gap={2} color="#B19EEF">
              <Icon as={Tv} boxSize={4} />
              <Text fontSize="14px" fontWeight="bold">Multi-Viewer</Text>
            </HStack>
            <VStack align="stretch" gap={3}>
              <Box>
                <Text fontSize="12px" color="#988BC7" mb={1}>Kick Username</Text>
                <Input
                  size="sm"
                  placeholder="e.g. xqc"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  bg="#170D27"
                  borderColor="#271E37"
                  color="white"
                  _hover={{ borderColor: '#392e4e' }}
                  _focus={{ borderColor: '#5227FF', boxShadow: 'none' }}
                />
              </Box>
              <Box>
                <Text fontSize="12px" color="#988BC7" mb={1}>Window Count (Max 10)</Text>
                <Input
                  size="sm"
                  type="number"
                  min={1}
                  max={10}
                  value={windowCount}
                  onChange={(e) => setWindowCount(Number(e.target.value))}
                  bg="#170D27"
                  borderColor="#271E37"
                  color="white"
                  _hover={{ borderColor: '#392e4e' }}
                  _focus={{ borderColor: '#5227FF', boxShadow: 'none' }}
                />
              </Box>
              <Button
                size="sm"
                bg="#5227FF"
                color="white"
                _hover={{ bg: '#4316FF' }}
                onClick={openWindows}
                gap={2}
                borderRadius="8px"
              >
                <Icon as={ExternalLink} boxSize={3.5} />
                Open Windows
              </Button>
            </VStack>
          </Box>
        </VStack>
      </Box>

      {/* Main Content Area */}
      <Box
        flex={1}
        position="relative"
        borderRadius={{ base: '12px', lg: '16px' }}
        overflowY="auto"
        border="1px solid #271E37"
        bg="#060010"
        p={{ base: 4, md: 8 }}
        display="flex"
        flexDirection="column"
        gap={8}
        css={{
          '&::-webkit-scrollbar': { display: 'none' },
          scrollbarWidth: 'none'
        }}
      >
        <Box>
          <Text fontSize="28px" fontWeight="700" color="white" mb={1} letterSpacing="-0.02em">
            Kick Companion
          </Text>
          <Text color="#988BC7" fontSize="15px">
            Manage your Kick stream tools in one place. Fast, easy, and creator-focused.
          </Text>
          <Box mt={2} p={2} bg="rgba(255, 165, 0, 0.1)" borderRadius="md" border="1px solid rgba(255, 165, 0, 0.3)">
            <Text fontSize="12px" color="orange.300">
              Note: This is a web-based companion tool. For browser extension features like direct chat injection,
              consider using this alongside official platform tools.
            </Text>
          </Box>
        </Box>

        {/* Chat Presets Section (Main Area) */}
        <Box>
          <HStack mb={4} gap={3} color="#B19EEF">
            <Icon as={MessageSquare} boxSize={5} />
            <Text fontSize="18px" fontWeight="700">Chat Presets</Text>
          </HStack>

          <VStack align="stretch" gap={5}>
            <HStack gap={2}>
              <Input
                placeholder="Add new chat preset..."
                value={newPreset}
                onChange={(e) => setNewPreset(e.target.value)}
                bg="#0D0716"
                borderColor="#271E37"
                color="white"
                h="44px"
                borderRadius="12px"
                _hover={{ borderColor: '#392e4e' }}
                _focus={{ borderColor: '#5227FF', boxShadow: 'none' }}
              />
              <IconButton
                bg="#5227FF"
                color="white"
                _hover={{ bg: '#4316FF' }}
                onClick={addPreset}
                h="44px"
                w="44px"
                borderRadius="12px"
                aria-label="Add preset"
              >
                <Icon as={Plus} boxSize={5} />
              </IconButton>
            </HStack>

            <Flex wrap="wrap" gap={3}>
              {presets.map((p) => (
                <HStack
                  key={p.id}
                  bg="#170D27"
                  px={4}
                  py={3}
                  borderRadius="14px"
                  border="1px solid #271E37"
                  _hover={{ borderColor: '#5227FF', bg: '#1c1131' }}
                  transition="all 0.2s"
                  group
                >
                  <Text color="white" fontSize="14px" fontWeight={500}>{p.text}</Text>
                  <HStack gap={1} ml={4}>
                    <IconButton
                      size="xs"
                      variant="ghost"
                      color="#988BC7"
                      aria-label="Copy"
                      onClick={() => copyToClipboard(p.text)}
                      _hover={{ color: 'white', bg: '#271E37' }}
                    >
                      <Icon as={Copy} boxSize={3.5} />
                    </IconButton>
                    <IconButton
                      size="xs"
                      variant="ghost"
                      color="#ff6b6b"
                      aria-label="Delete"
                      onClick={() => removePreset(p.id)}
                      _hover={{ color: '#ff4d4d', bg: 'rgba(255, 107, 107, 0.1)' }}
                    >
                      <Icon as={Trash2} boxSize={3.5} />
                    </IconButton>
                  </HStack>
                </HStack>
              ))}
            </Flex>
          </VStack>
        </Box>

        {/* Info Box */}
        <Box bg="#170D27" p={5} borderRadius="20px" border="1px solid #271E37" mt="auto">
          <Text color="#B19EEF" fontSize="13px" fontWeight="bold" mb={1} textTransform="uppercase" letterSpacing="0.5px">
            Pro Tip
          </Text>
          <Text color="#988BC7" fontSize="13px" lineHeight="1.6">
            Use the Multi-Viewer to monitor your stream from different sessions or as a moderator tool.
            The Revenue Calculator helps you estimate your earnings based on Kick&apos;s creator-friendly 95/5 split.
          </Text>
        </Box>

        {/* Mobile Controls Trigger */}
        <Flex
          as="button"
          display={{ base: 'flex', lg: 'none' }}
          position="absolute"
          bottom={4}
          right={4}
          align="center"
          gap={2}
          bg="#5227FF"
          px={4}
          py={2.5}
          borderRadius="12px"
          cursor="pointer"
          onClick={() => setMobileControlsOpen(true)}
          boxShadow="0 4px 20px rgba(82, 39, 255, 0.4)"
          zIndex={10}
        >
          <Icon as={Settings} boxSize={4} color="#fff" />
          <Text fontSize="13px" fontWeight={600} color="#fff">Controls</Text>
        </Flex>
      </Box>

      {/* Mobile Drawer */}
      {isMobile && mobileControlsOpen && (
        <Box
          position="fixed"
          inset={0}
          bg="rgba(0,0,0,0.6)"
          zIndex={1000}
          onClick={() => setMobileControlsOpen(false)}
        >
          <Box
            position="absolute"
            bottom={0}
            left={0}
            right={0}
            bg="#0D0716"
            p={6}
            borderTopRadius="24px"
            onClick={(e) => e.stopPropagation()}
            transform={mobileControlsOpen ? 'translateY(0)' : 'translateY(100%)'}
            transition="transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
          >
            <Flex justify="center" mb={4} cursor="pointer" onClick={() => setMobileControlsOpen(false)}>
              <Box w="40px" h="4px" bg="#392e4e" borderRadius="2px" />
            </Flex>
            <VStack align="stretch" gap={6}>
              <Flex justify="space-between" align="center">
                <Text fontSize="20px" fontWeight="700" color="white">Controls</Text>
                <IconButton
                  size="sm"
                  variant="ghost"
                  onClick={() => setMobileControlsOpen(false)}
                  color="#988BC7"
                >
                  <Icon as={ChevronUp} boxSize={5} />
                </IconButton>
              </Flex>

              <Text color="#988BC7" fontSize="14px">
                Revenue Calculator and Multi-Viewer are available on desktop. Use Chat Presets here to quickly copy messages.
              </Text>

              <Button
                bg="#5227FF"
                color="white"
                h="48px"
                borderRadius="14px"
                onClick={() => setMobileControlsOpen(false)}
                _hover={{ bg: '#4316FF' }}
              >
                Close
              </Button>
            </VStack>
          </Box>
        </Box>
      )}
    </Flex>
  );
}
