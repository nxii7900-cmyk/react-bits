import {
  Box,
  Flex,
  VStack,
  HStack,
  Text,
  Icon,
  Progress,
  Grid
} from '@chakra-ui/react';
import { Upload, Trash2, Scissors, Maximize, Music, Monitor, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';
import { useRef, useState } from 'react';

const SliderInput = ({ label, value, onChange, min, max, step = 1, suffix = '' }) => (
  <Box w="100%" mt={2} bg="#170D27" p={3} borderRadius="8px" border="1px solid #271E37">
    <HStack justify="space-between" mb={2}>
      <Text fontSize="xs" color="#988BC7">{label}</Text>
      <Text fontSize="xs" color="#fff" fontFamily="mono">{value}{suffix}</Text>
    </HStack>
    <Box>
      {/* Basic HTML slider for maximum compatibility if Chakra Slider is tricky */}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        style={{
          width: '100%',
          height: '4px',
          background: '#271E37',
          borderRadius: '2px',
          outline: 'none',
          accentColor: '#5227FF'
        }}
      />
    </Box>
  </Box>
);

const EditCell = ({ icon: IconComponent, label, isActive, onClick, disabled }) => (
  <Flex
    as="button"
    direction="column"
    align="center"
    justify="center"
    gap={2}
    p={3}
    bg={isActive ? 'rgba(82, 39, 255, 0.2)' : '#170D27'}
    border={isActive ? '1px solid #5227FF' : '1px solid #271E37'}
    borderRadius="12px"
    cursor={disabled ? 'not-allowed' : 'pointer'}
    opacity={disabled ? 0.5 : 1}
    onClick={disabled ? undefined : onClick}
    transition="all 0.2s"
    _hover={{ borderColor: disabled ? '#271E37' : '#5227FF', transform: disabled ? 'none' : 'translateY(-2px)' }}
  >
    <Icon as={IconComponent} boxSize={5} color={isActive ? '#5227FF' : '#988BC7'} />
    <Text fontSize="11px" fontWeight="600" color={isActive ? '#fff' : '#988BC7'}>
      {label}
    </Text>
  </Flex>
);

export default function Controls({
  loaded,
  options,
  setOptions,
  onUpload,
  onProcess,
  onClear,
  isProcessing,
  progress,
  hasVideo,
  toolSelector
}) {
  const fileInputRef = useRef(null);
  const [expandedOption, setExpandedOption] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) onUpload(file);
  };

  if (!loaded) {
    return (
      <Box p={4} textAlign="center">
        <Text color="#988BC7">Loading FFmpeg...</Text>
        <Progress.Root mt={4} value={null}>
          <Progress.Track bg="#271E37" h="4px" borderRadius="full">
            <Progress.Range bg="#5227FF" borderRadius="full" />
          </Progress.Track>
        </Progress.Root>
      </Box>
    );
  }

  return (
    <VStack align="stretch" spacing={6} p={4} bg="#0D0716" borderRadius="12px" border="1px solid #271E37" h="100%" overflowY="auto">
      {toolSelector && <Box mb={2}>{toolSelector}</Box>}

      <Box>
        <Text fontSize="xs" fontWeight="bold" color="#988BC7" mb={3} textTransform="uppercase" letterSpacing="0.5px">
          Media Source
        </Text>
        {!hasVideo ? (
          <Flex
            as="button"
            align="center"
            justify="center"
            gap={2}
            w="100%"
            py={3}
            borderRadius="12px"
            border="1px dashed #5227FF"
            color="#fff"
            bg="rgba(82, 39, 255, 0.05)"
            _hover={{ bg: 'rgba(82, 39, 255, 0.1)', borderColor: '#6B44FF' }}
            onClick={() => fileInputRef.current?.click()}
          >
            <Icon as={Upload} boxSize={4} />
            <Text fontSize="sm" fontWeight="600">Upload Video</Text>
          </Flex>
        ) : (
          <Flex
            as="button"
            align="center"
            justify="center"
            gap={2}
            w="100%"
            py={2}
            borderRadius="8px"
            border="1px solid #ff4d4d"
            color="#ff4d4d"
            bg="transparent"
            _hover={{ bg: 'rgba(255, 77, 77, 0.1)' }}
            onClick={onClear}
          >
            <Icon as={Trash2} boxSize={4} />
            <Text fontSize="sm" fontWeight="600">Clear Video</Text>
          </Flex>
        )}
        <input
          type="file"
          accept="video/*"
          style={{ display: 'none' }}
          ref={fileInputRef}
          onChange={handleFileChange}
        />
      </Box>

      <Box>
        <Text fontSize="xs" fontWeight="bold" color="#988BC7" mb={3} textTransform="uppercase" letterSpacing="0.5px">
          Edit Options
        </Text>
        <Grid templateColumns="repeat(2, 1fr)" gap={3}>
          <EditCell
            icon={Monitor}
            label="Grayscale"
            isActive={options.grayscale}
            onClick={() => setOptions({ ...options, grayscale: !options.grayscale })}
            disabled={!hasVideo}
          />
          <EditCell
            icon={Music}
            label="Mute"
            isActive={options.mute}
            onClick={() => setOptions({ ...options, mute: !options.mute })}
            disabled={!hasVideo}
          />
          <EditCell
            icon={Scissors}
            label="Trim"
            isActive={options.trim.enabled}
            onClick={() => {
              setOptions({ ...options, trim: { ...options.trim, enabled: !options.trim.enabled } });
              setExpandedOption(expandedOption === 'trim' ? null : 'trim');
            }}
            disabled={!hasVideo}
          />
          <EditCell
            icon={Maximize}
            label="Resize"
            isActive={options.resize.enabled}
            onClick={() => {
              setOptions({ ...options, resize: { ...options.resize, enabled: !options.resize.enabled } });
              setExpandedOption(expandedOption === 'resize' ? null : 'resize');
            }}
            disabled={!hasVideo}
          />
        </Grid>
      </Box>

      {hasVideo && expandedOption === 'trim' && options.trim.enabled && (
        <VStack align="stretch" spacing={1}>
          <Text fontSize="11px" color="#988BC7" fontWeight="bold" mb={1}>TRIM SETTINGS</Text>
          <SliderInput
            label="Start Time"
            value={options.trim.start}
            onChange={(v) => setOptions({ ...options, trim: { ...options.trim, start: v } })}
            min={0}
            max={60}
            suffix="s"
          />
          <SliderInput
            label="End Time"
            value={options.trim.end}
            onChange={(v) => setOptions({ ...options, trim: { ...options.trim, end: v } })}
            min={0}
            max={60}
            suffix="s"
          />
        </VStack>
      )}

      {hasVideo && expandedOption === 'resize' && options.resize.enabled && (
        <VStack align="stretch" spacing={1}>
          <Text fontSize="11px" color="#988BC7" fontWeight="bold" mb={1}>RESIZE SETTINGS</Text>
          <SliderInput
            label="Scale Factor"
            value={options.resize.scale}
            onChange={(v) => setOptions({ ...options, resize: { ...options.resize, scale: v } })}
            min={0.1}
            max={2}
            step={0.1}
            suffix="x"
          />
        </VStack>
      )}

      {hasVideo && (
        <Box>
          <HStack justify="space-between" mb={2} cursor="pointer" onClick={() => setExpandedOption(expandedOption === 'mirror' ? null : 'mirror')}>
            <HStack>
              <Icon as={RotateCcw} boxSize={4} color="#B19EEF" />
              <Text fontSize="xs" fontWeight="bold" color="#988BC7" textTransform="uppercase" letterSpacing="0.5px">Mirror</Text>
            </HStack>
            <Icon as={expandedOption === 'mirror' ? ChevronUp : ChevronDown} boxSize={4} color="#988BC7" />
          </HStack>

          {expandedOption === 'mirror' && (
            <Box as="select"
              style={{
                width: '100%',
                background: '#170D27',
                border: '1px solid #271E37',
                borderRadius: '8px',
                color: '#fff',
                padding: '8px',
                fontSize: '13px',
                marginTop: '4px'
              }}
              value={options.mirror}
              onChange={(e) => setOptions({ ...options, mirror: e.target.value })}
            >
              <option value="none">None</option>
              <option value="horizontal">Horizontal Flip</option>
              <option value="vertical">Vertical Flip</option>
            </Box>
          )}
        </Box>
      )}

      <Box pt={2}>
        <Flex
          as="button"
          align="center"
          justify="center"
          w="100%"
          h="48px"
          bg="#5227FF"
          color="#fff"
          borderRadius="12px"
          _hover={{ bg: '#6B44FF', transform: isProcessing ? 'none' : 'scale(1.02)' }}
          _active={{ transform: 'scale(0.98)' }}
          transition="all 0.2s"
          onClick={!isProcessing && hasVideo ? onProcess : undefined}
          opacity={isProcessing || !hasVideo ? 0.6 : 1}
          cursor={isProcessing || !hasVideo ? 'not-allowed' : 'pointer'}
          boxShadow="0 4px 15px rgba(82, 39, 255, 0.3)"
        >
          <Text fontWeight="700">
            {isProcessing ? `Processing ${progress}%` : 'Process Video'}
          </Text>
        </Flex>
      </Box>
    </VStack>
  );
}
