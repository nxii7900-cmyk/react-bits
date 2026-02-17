import {
  Box,
  Flex,
  VStack,
  HStack,
  Text,
  Switch,
  Slider,
  Icon,
  Progress
} from '@chakra-ui/react';
import { Upload, Trash2, Scissors, Maximize, Music, Monitor, RotateCcw } from 'lucide-react';
import { useRef } from 'react';

const SliderInput = ({ label, value, onChange, min, max, step = 1, suffix = '' }) => (
  <Box w="100%">
    <HStack justify="space-between" mb={2}>
      <Text fontSize="xs" color="#988BC7">{label}</Text>
      <Text fontSize="xs" color="#fff" fontFamily="mono">{value}{suffix}</Text>
    </HStack>
    <Slider.Root
      min={min}
      max={max}
      step={step}
      value={[value]}
      onValueChange={({ value: v }) => onChange(v[0])}
    >
      <Slider.Control>
        <Slider.Track bg="#271E37" h="6px" borderRadius="3px">
          <Slider.Range bg="#5227FF" />
        </Slider.Track>
        <Slider.Thumb index={0} boxSize={4} bg="#fff" borderRadius="full" />
      </Slider.Control>
    </Slider.Root>
  </Box>
);

const SwitchInput = ({ label, icon, checked, onChange }) => (
  <HStack justify="space-between" w="100%">
    <HStack>
      {icon && <Icon as={icon} boxSize={4} color="#B19EEF" />}
      <Text fontSize="sm" color="#fff">{label}</Text>
    </HStack>
    <Switch.Root checked={checked} onCheckedChange={({ checked: c }) => onChange(c)} colorScheme="purple">
      <Switch.HiddenInput />
      <Switch.Control />
    </Switch.Root>
  </HStack>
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
        <Text fontSize="xs" fontWeight="bold" color="#988BC7" mb={2} textTransform="uppercase">
          Media
        </Text>
        {!hasVideo ? (
          <Flex
            as="button"
            align="center"
            justify="center"
            gap={2}
            w="100%"
            py={2}
            borderRadius="8px"
            border="1px solid #5227FF"
            color="#fff"
            bg="transparent"
            _hover={{ bg: 'rgba(82, 39, 255, 0.1)' }}
            onClick={() => fileInputRef.current?.click()}
          >
            <Icon as={Upload} boxSize={4} />
            <Text fontSize="sm">Upload Video</Text>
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
            <Text fontSize="sm">Clear Video</Text>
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

      {hasVideo && (
        <>
          <Box>
            <Text fontSize="xs" fontWeight="bold" color="#988BC7" mb={4} textTransform="uppercase">
              Filters
            </Text>
            <VStack align="stretch" spacing={4}>
              <SwitchInput
                label="Grayscale"
                icon={Monitor}
                checked={options.grayscale}
                onChange={(v) => setOptions({ ...options, grayscale: v })}
              />

              <SwitchInput
                label="Mute Audio"
                icon={Music}
                checked={options.mute}
                onChange={(v) => setOptions({ ...options, mute: v })}
              />

              <Box>
                <SwitchInput
                  label="Trim"
                  icon={Scissors}
                  checked={options.trim.enabled}
                  onChange={(v) => setOptions({
                    ...options,
                    trim: { ...options.trim, enabled: v }
                  })}
                />
                {options.trim.enabled && (
                  <VStack spacing={4} mt={4} px={2}>
                    <SliderInput
                      label="Start"
                      value={options.trim.start}
                      onChange={(v) => setOptions({
                        ...options,
                        trim: { ...options.trim, start: v }
                      })}
                      min={0}
                      max={60}
                      suffix="s"
                    />
                    <SliderInput
                      label="End"
                      value={options.trim.end}
                      onChange={(v) => setOptions({
                        ...options,
                        trim: { ...options.trim, end: v }
                      })}
                      min={0}
                      max={60}
                      suffix="s"
                    />
                  </VStack>
                )}
              </Box>

              <Box>
                <SwitchInput
                  label="Resize"
                  icon={Maximize}
                  checked={options.resize.enabled}
                  onChange={(v) => setOptions({
                    ...options,
                    resize: { ...options.resize, enabled: v }
                  })}
                />
                {options.resize.enabled && (
                  <Box px={2} mt={2}>
                    <SliderInput
                      label="Scale"
                      value={options.resize.scale}
                      onChange={(v) => setOptions({
                        ...options,
                        resize: { ...options.resize, scale: v }
                      })}
                      min={0.1}
                      max={2}
                      step={0.1}
                      suffix="x"
                    />
                  </Box>
                )}
              </Box>

              <Box>
                <HStack mb={2}>
                  <Icon as={RotateCcw} boxSize={4} color="#B19EEF" />
                  <Text fontSize="sm" color="#fff">Mirror</Text>
                </HStack>
                <Box as="select"
                  size="sm"
                  style={{
                    width: '100%',
                    background: '#170D27',
                    border: '1px solid #271E37',
                    borderRadius: '6px',
                    color: '#fff',
                    padding: '4px 8px',
                    fontSize: '14px'
                  }}
                  value={options.mirror}
                  onChange={(e) => setOptions({ ...options, mirror: e.target.value })}
                >
                  <option value="none">None</option>
                  <option value="horizontal">Horizontal</option>
                  <option value="vertical">Vertical</option>
                </Box>
              </Box>
            </VStack>
          </Box>

          <Box pt={4}>
            <Flex
              as="button"
              align="center"
              justify="center"
              w="100%"
              h="44px"
              bg="#5227FF"
              color="#fff"
              borderRadius="8px"
              _hover={{ bg: '#6B44FF' }}
              onClick={!isProcessing ? onProcess : undefined}
              opacity={isProcessing ? 0.7 : 1}
              cursor={isProcessing ? 'not-allowed' : 'pointer'}
            >
              <Text fontWeight="600">
                {isProcessing ? `Processing ${progress}%` : 'Apply Edits'}
              </Text>
            </Flex>
          </Box>
        </>
      )}
    </VStack>
  );
}
