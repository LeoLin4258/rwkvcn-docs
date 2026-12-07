// Migrated from V1, should be rewritten in the future.

export const chartData = [
    {
        name: 'Uncheatable-Eval-14B',
        labels: ['Average', 'ao3\nenglish', 'bbc\nnews', 'wikipedia\nenglish', 'arxiv\nother', 'arxiv\nphysics', 'github\ncpp', 'github\npython'],
        datasets: [
            { label: 'rwkv7-g1m-13.3b-20261130', data: [6.636, 9.166, 8.147, 7.476, 6.644, 6.627, 3.420, 4.971] },
            { label: 'rwkv7-g1l-13.3b-20261031', data: [6.661, 9.175, 8.144, 7.482, 6.676, 6.653, 3.445, 5.049] },
            { label: 'Mistral-Nemo-Base-2407', data: [6.778, 9.238, 7.977, 7.402, 6.975, 6.840, 3.586, 5.427] },
            { label: 'Ministral-3-14B-Base-2512', data: [6.790, 9.743, 8.335, 7.583, 6.722, 6.542, 3.402, 5.204] },
            { label: 'gemma-3-12b-pt', data: [6.841, 9.780, 7.886, 7.373, 7.048, 6.874, 3.514, 5.412] },
            { label: 'MiniCPM5-15B-A2.5B-Base', data: [6.852, 9.980, 8.685, 7.789, 6.627, 6.588, 3.313, 4.983] },
            { label: 'Qwen3-14B-Base', data: [6.874, 9.795, 8.450, 7.845, 6.853, 6.753, 3.311, 5.111] },
            { label: 'Qwen2.5-14B', data: [6.888, 9.719, 8.239, 7.753, 6.970, 6.894, 3.430, 5.213] },
            { label: 'Llama-2-13b-hf', data: [7.297, 9.735, 8.048, 7.612, 7.699, 7.525, 4.173, 6.284] },
            { label: 'Gravity-16B-A3B-Base', data: [7.332, 10.099, 8.686, 8.341, 7.246, 7.248, 3.839, 5.865] }
        ]
    },
    {
        name: 'Uncheatable-Eval-7B',
        labels: ['Average', 'ao3\nenglish', 'bbc\nnews', 'wikipedia\nenglish', 'arxiv\nother', 'arxiv\nphysics', 'github\ncpp', 'github\npython'],
        datasets: [
            { label: 'Meta-Llama-3.1-8B', data: [6.997, 9.766, 8.085, 7.574, 7.155, 6.967, 3.751, 5.683] },
            { label: 'rwkv7-g1m-7.2b-20261130', data: [6.998, 9.508, 8.496, 7.880, 7.020, 7.001, 3.719, 5.363] },
            { label: 'Qwen3.5-9B-Base', data: [7.006, 10.092, 8.723, 7.980, 6.770, 6.721, 3.539, 5.216] },
            { label: 'rwkv7-g1l-7.2b-20261031', data: [7.022, 9.521, 8.488, 7.873, 7.057, 7.025, 3.745, 5.442] },
            { label: 'Ministral-3-8B-Base-2512', data: [7.024, 10.097, 8.547, 7.830, 6.960, 6.778, 3.550, 5.410] },
            { label: 'Mistral-7B-v0.1', data: [7.109, 9.754, 8.090, 7.645, 7.326, 7.177, 3.912, 5.860] },
            { label: 'Falcon-H1-7B-Base', data: [7.121, 10.067, 8.427, 7.903, 7.062, 6.905, 3.741, 5.741] },
            { label: 'Qwen3-8B-Base', data: [7.131, 10.124, 8.710, 8.136, 7.106, 7.012, 3.489, 5.341] },
            { label: 'marin-8b-base', data: [7.156, 9.821, 8.108, 7.776, 7.184, 6.951, 4.140, 6.113] },
            { label: 'rnj-1', data: [7.258, 10.333, 9.007, 8.612, 7.329, 7.318, 3.182, 5.024] },
            { label: 'granite-4.1-8b-base', data: [7.284, 10.162, 8.661, 8.194, 7.305, 7.236, 3.752, 5.680] },
            { label: 'Qwen2.5-7B', data: [7.298, 10.264, 8.662, 8.242, 7.372, 7.323, 3.674, 5.550] }
        ]
    },
    {
        name: 'Uncheatable-Eval-3B',
        labels: ['Average', 'ao3\nenglish', 'bbc\nnews', 'wikipedia\nenglish', 'arxiv\nother', 'arxiv\nphysics', 'github\ncpp', 'github\npython'],
        datasets: [
            { label: 'gemma-4-E4B', data: [7.173, 10.098, 8.202, 7.799, 7.473, 7.426, 3.667, 5.549] },
            { label: 'rwkv7-g1m-2.9b-20261130', data: [7.396, 9.842, 8.861, 8.272, 7.459, 7.437, 4.060, 5.837] },
            { label: 'Spark-X2.6-4B-Base', data: [7.397, 10.939, 9.257, 8.504, 7.184, 7.274, 3.700, 4.924] },
            { label: 'Qwen3.5-4B-Base', data: [7.402, 10.601, 9.176, 8.449, 7.115, 7.066, 3.850, 5.560] },
            { label: 'rwkv7-g1l-2.9b-20261031', data: [7.413, 9.850, 8.846, 8.265, 7.489, 7.455, 4.076, 5.910] },
            { label: 'gemma-3-4b-pt', data: [7.453, 10.525, 8.374, 8.028, 7.680, 7.510, 4.010, 6.045] },
            { label: 'Nanbeige4.2-3B-Base', data: [7.468, 11.095, 9.149, 8.364, 7.169, 7.096, 3.854, 5.551] },
            { label: 'Qwen3-4B-Base', data: [7.477, 10.568, 9.142, 8.581, 7.414, 7.339, 3.692, 5.606] },
            { label: 'Ministral-3-3B-Base-2512', data: [7.502, 10.803, 9.029, 8.333, 7.402, 7.208, 3.869, 5.867] },
            { label: 'Llama-3.2-3B', data: [7.541, 10.334, 8.542, 8.138, 7.745, 7.563, 4.218, 6.249] },
            { label: 'K2-Horizon-3.7B-Pretrain', data: [7.683, 10.646, 9.019, 8.574, 7.672, 7.802, 4.074, 5.991] },
            { label: 'Falcon-H1-3B-Base', data: [7.693, 10.744, 8.973, 8.526, 7.579, 7.445, 4.246, 6.340] }
        ]
    },
    {
        name: 'Uncheatable-Eval-1B',
        labels: ['Average', 'ao3\nenglish', 'bbc\nnews', 'wikipedia\nenglish', 'arxiv\nother', 'arxiv\nphysics', 'github\ncpp', 'github\npython'],
        datasets: [
            { label: 'gemma-4-E2B', data: [7.753, 10.739, 8.610, 8.274, 8.078, 8.051, 4.237, 6.279] },
            { label: 'rwkv7-g1m-1.5b-20261130', data: [7.895, 10.352, 9.379, 8.825, 7.955, 7.927, 4.479, 6.351] },
            { label: 'rwkv7-g1l-1.5b-20261031', data: [7.909, 10.357, 9.365, 8.813, 7.984, 7.942, 4.493, 6.407] },
            { label: 'Qwen3-1.7B-Base', data: [8.048, 11.229, 9.713, 9.192, 7.997, 7.930, 4.108, 6.164] },
            { label: 'Qwen3.5-2B-Base', data: [8.146, 11.453, 9.979, 9.233, 7.820, 7.767, 4.470, 6.301] },
            { label: 'Index-1.9B', data: [8.149, 10.955, 9.285, 8.834, 8.156, 7.942, 4.754, 7.120] },
            { label: 'Spark-X2.5-1.7B-Base', data: [8.154, 11.599, 9.823, 9.174, 8.074, 8.029, 4.319, 6.063] },
            { label: 'Qwen2.5-1.5B', data: [8.167, 11.268, 9.504, 9.167, 8.277, 8.246, 4.337, 6.372] },
            { label: 'Falcon-H1-1.5B-Deep-Base', data: [8.214, 11.166, 9.449, 9.052, 8.074, 8.090, 4.763, 6.905] },
            { label: 'Youtu-LLM-2B-Base', data: [8.215, 12.042, 9.942, 9.069, 8.074, 8.038, 4.234, 6.104] },
            { label: 'SmolLM2-1.7B', data: [8.228, 10.686, 9.244, 9.088, 8.572, 8.635, 4.560, 6.813] },
            { label: 'Llama-3.2-1B', data: [8.279, 11.155, 9.174, 8.860, 8.529, 8.333, 4.864, 7.037] }
        ]
    },
    {
      name: 'RWKV-7-MMLU-Benchmark',
      model: ['rwkv7-g1m-13.3b', 'rwkv7-g1m-7.2b', 'rwkv7-g1m-2.9b', 'rwkv7-g1m-1.5b'],
      series: [
          { name: 'MMLU (0-shot NoCoT)', type: 'bar', data: [0.764, 0.644, 0.611, 0.516] }
      ]
    },
    {
      name: 'RWKV-7-MMLU-PRO-Benchmark',
      model: ['rwkv7-g1m-13.3b', 'rwkv7-g1m-7.2b', 'rwkv7-g1m-2.9b', 'rwkv7-g1m-1.5b'],
      series: [
          { name: 'MMLU-Pro (0-shot NoCoT)', type: 'bar', data: [0.426, 0.317, 0.233, 0.179] }
      ]
    },
    {
      name: 'RWKV-7-MMLU-Variants-Benchmark',
      model: ['rwkv7-g1m-13.3b', 'rwkv7-g1m-7.2b', 'rwkv7-g1m-2.9b', 'rwkv7-g1m-1.5b'],
      series: [
          { name: 'MMLU Redux 2.0 (0-shot NoCoT)', type: 'bar', data: [0.771, 0.686, 0.629, 0.551] }
      ]
    },
    {
      name: 'RWKV-7-GSM8K-Benchmark',
      model: ['rwkv7-g1m-13.3b', 'rwkv7-g1m-7.2b', 'rwkv7-g1m-2.9b', 'rwkv7-g1m-1.5b'],
      series: [
          { name: 'GSM8K (CoT, avg@1)', type: 'bar', data: [0.931, 0.875, 0.694, 0.537] }
      ]
    },
    {
      name: 'RWKV-7-MATH500-Benchmark',
      model: ['rwkv7-g1m-13.3b', 'rwkv7-g1m-7.2b', 'rwkv7-g1m-2.9b', 'rwkv7-g1m-1.5b'],
      series: [
          { name: 'MATH-500 (CoT, avg@8)', type: 'bar', data: [0.906, 0.747, 0.579, 0.347] }
      ]
    },
    {
      name: 'RWKV-7-GeneralMath-Benchmark',
      model: ['rwkv7-g1m-13.3b', 'rwkv7-g1m-7.2b', 'rwkv7-g1m-2.9b', 'rwkv7-g1m-1.5b'],
      series: [
          { name: 'Hendrycks MATH (avg@4)', type: 'bar', data: [0.915, 0.748, 0.585, 0.350] },
          { name: 'GSM+ (avg@1)', type: 'bar', data: [0.847, 0.763, 0.566, 0.402] },
          { name: 'OlympiadBench (avg@1)', type: 'bar', data: [0.585, 0.382, 0.148, 0.047] },
          { name: 'AIME 24 (avg@128)', type: 'bar', data: [0.504, 0.176, 0.017, 0.002] },
          { name: 'AIME 25 (avg@128)', type: 'bar', data: [0.403, 0.169, 0.049, 0.006] }
      ]
    },
    {
      name: 'RWKV-7-IFEval-Benchmark',
      model: ['rwkv7-g1m-13.3b', 'rwkv7-g1m-7.2b', 'rwkv7-g1m-2.9b', 'rwkv7-g1m-1.5b'],
      series: [
          { name: 'IFEval (CoT)', type: 'bar', data: [0.760, 0.638, 0.519, 0.414] },
          { name: 'IFBench Test (CoT)', type: 'bar', data: [0.280, 0.213, 0.107, 0.097] },
          { name: 'IFBench Multiturn (CoT)', type: 'bar', data: [0.324, 0.256, 0.196, 0.143] }
      ]
    },
    {
      name: 'RWKV-7-GPQA-Benchmark',
      model: ['rwkv7-g1m-13.3b', 'rwkv7-g1m-7.2b', 'rwkv7-g1m-2.9b', 'rwkv7-g1m-1.5b'],
      series: [
          { name: 'GPQA Main (avg@1)', type: 'bar', data: [0.484, 0.345, 0.277, 0.263] },
          { name: 'GPQA Diamond (avg@16)', type: 'bar', data: [0.484, 0.345, 0.275, 0.262] }
      ]
    },
    {
      name: 'RWKV-7-Coding-Benchmark',
      model: ['rwkv7-g1l-13.3b', 'rwkv7-g1l-7.2b', 'rwkv7-g1l-2.9b', 'rwkv7-g1l-1.5b'],
      series: [
          { name: 'HumanEval (avg@16)', type: 'bar', data: [0.821, 0.720, 0.550, 0.481] },
          { name: 'HumanEval+ (avg@16)', type: 'bar', data: [0.814, 0.688, 0.520, 0.432] },
          { name: 'MBPP (avg@8)', type: 'bar', data: [0.715, 0.597, 0.484, 0.410] },
          { name: 'MBPP+ (avg@8)', type: 'bar', data: [0.708, 0.664, 0.570, 0.458] },
          { name: 'BigCodeBench (avg@4)', type: 'bar', data: [0.413, 0.336, 0.255, 0.160] }
      ]
    },
    {
      name: 'RWKV-7-Chinese-Benchmark',
      model: ['rwkv7-g1m-13.3b', 'rwkv7-g1m-7.2b', 'rwkv7-g1m-2.9b', 'rwkv7-g1m-1.5b'],
      series: [
          { name: 'C-Eval (0-shot NoCoT)', type: 'bar', data: [0.629, 0.549, 0.480, 0.379] }
      ]
    },
    {
        name: 'RULER-Datas',
        model: ['RWKV-6-7B-v2.1-4k', 'RWKV-6-3B-v2.1-4k', 'RWKV-6-1.6B-v2.1-4k', 'Llama2-7B-4k', 'Mamba-2.8B-4k', 'Mamba-1.4B-4k'],
        series: [
            { name: 'niah_single_1', type: 'bar', data: [100, 100, 98, 97.6, 100, 94] },
            { name: 'niah_single_2', type: 'bar', data: [98.67, 88, 53, 100, 19, 21] },
            { name: 'niah_single_3', type: 'bar', data: [95, 79, 55, 96.8, 1, 5] },
            { name: 'niah_multikey_1', type: 'bar', data: [48.33, 36, 25, 100, 7, 8] },
            { name: 'niah_multikey_2', type: 'bar', data: [7.67, 1, 1, 84.4, 0, 0] },
            { name: 'niah_multikey_3', type: 'bar', data: [1.33, 0, 0, 60, 1, 0] },
            { name: 'niah_multivalue', type: 'bar', data: [80.42, 38.5, 25, 94, 0.75, 5.25] },
            { name: 'niah_multiquery', type: 'bar', data: [83.67, 40.75, 20.75, 96.7, 1.25, 4.75] },
            { name: 'vt', type: 'bar', data: [7.53, 11.8, 1.4, 63.12, 45, 23.4] },
            { name: 'cwe', type: 'bar', data: [38.6, 30.3, 11, 73.04, 2, 15.5] },
            { name: 'fwe', type: 'bar', data: [78.33, 62.67, 46.33, 78.8, 53, 57.33] },
            { name: 'qa_1', type: 'bar', data: [45, 35, 35, 59.2, 23, 24] },
            { name: 'qa_2', type: 'bar', data: [37, 25, 28, 42, 18, 23] }
        ]
    },
    {
        name: 'LongBench-Datas',
        model: ['GPT-3.5-Turbo-16k', 'Llama2-7B-chat-4k', 'LongChat-v1.5-7B-32k', 'XGen-7B-8k', 'InternLM-7B-8k', 'ChatGLM2-6B-32k', 'Vicuna-v1.5-7B-16k', 'ChatGLM3-6B-32k', 'RWKV-6-World-7B-v2.1-4k'],
        series: [
            { name: 'NarrativeQA', type: 'bar', data: [23.6, 18.7, 16.9, 18.0, 12.1, 21.1, 19.4, 26.0, 20.75] },
            { name: 'Qasper', type: 'bar', data: [43.3, 19.2, 27.7, 18.1, 16.7, 31.5, 26.1, 43.3, 40.2] },
            { name: 'MultiFieldQA-en', type: 'bar', data: [52.3, 36.8, 41.4, 37.7, 23.4, 46.2, 38.5, 51.7, 36.01] },
            { name: 'MultiFieldQA-zh', type: 'bar', data: [61.2, 11.9, 29.1, 14.8, 33.6, 51.6, 43.0, 62.3, 50.19] },
            { name: 'HotpotQA', type: 'bar', data: [51.6, 25.4, 31.5, 29.7, 28.7, 45.1, 25.3, 54.4, 22.74] },
            { name: '2WikiMQA', type: 'bar', data: [37.7, 32.8, 20.6, 21.1, 22.8, 34.0, 20.8, 44.9, 16.3] },
            { name: 'Musique', type: 'bar', data: [26.9, 9.4, 9.7, 10.3, 9.0, 21.9, 9.8, 40.4, 10.49] },
            { name: 'DuReader (zh)', type: 'bar', data: [28.7, 5.2, 19.5, 11.0, 11.1, 37.6, 19.3, 44.78, 28.01] },
            { name: 'GovReport', type: 'bar', data: [29.5, 27.3, 30.8, 27.3, 9.7, 32.4, 27.9, 36.8, 31.64] },
            { name: 'QMSum', type: 'bar', data: [23.4, 20.8, 22.7, 20.5, 15.9, 24.0, 22.8, 23.9, 21.31] },
            { name: 'MultiNews', type: 'bar', data: [26.7, 25.8, 26.4, 26.2, 22.8, 26.5, 27.2, 27.9, 26.06] },
            { name: 'VCSUM (zh)', type: 'bar', data: [16.0, 0.2, 9.9, 2.2, 12.4, 16.2, 15.1, 17.8, 15.19] },
            { name: 'TREC', type: 'bar', data: [68.0, 61.5, 63.5, 65.5, 52.0, 62.5, 71.5, 79.0, 55.5] },
            { name: 'TriviaQA', type: 'bar', data: [91.4, 77.8, 82.3, 77.8, 77.8, 78.7, 86.2, 87.1, 86.89] },
            { name: 'SAMSum', type: 'bar', data: [41.7, 40.7, 34.2, 25.3, 21.2, 36.3, 40.8, 38.2, 44.25] },
            { name: 'LSHT (zh)', type: 'bar', data: [29.2, 19.8, 23.2, 20.5, 15.2, 27.7, 28.8, 42.0, 30.2] },
            { name: 'Passage Count', type: 'bar', data: [4.5, 2.1, 1.0, 2.1, 3.0, 1.5, 6.5, 2.0, 5] },
            { name: 'PassageRetrieval-en', type: 'bar', data: [71.0, 9.8, 30.5, 8.5, 6.0, 77.0, 4.5, 99.0, 34.5] },
            { name: 'PassageRetrieval-zh', type: 'bar', data: [77.5, 0.5, 7.6, 3.5, 0.9, 64.5, 5.0, 94.0, 54.22] },
            { name: 'LCC', type: 'bar', data: [54.7, 52.4, 53.0, 38.6, 44.1, 55.6, 51.0, 57.66, 73.84] },
            { name: 'RepoBench-P', type: 'bar', data: [53.6, 43.8, 55.3, 38.6, 28.8, 49.9, 43.5, 54.76, 54.1] }
        ]
    },
    {
        name: 'LongBench-RWKV-Mamba-Llama2-综合评分对比',
        model: ['RWKV-6-World-1B6-v2.1', 'RWKV-6-World-3B-v2.1', 'RWKV-6-World-7B-v2.1-4k', 'Mamba-1B4', 'Mamba-2B8', 'Llama2-7B', 'Mistral-7B'],
        series: [
            { name: 'Single DocQ', type: 'bar', data: [16.470, 14.335, 36.788, 7.758, 5.548, 21.650, 17.538] },
            { name: 'Few-shc', type: 'bar', data: [29.868, 35.443, 54.203, 25.973, 17.605, 49.950, 52.833] },
            { name: 'Summarization', type: 'bar', data: [17.525, 18.038, 23.550, 10.595, 11.718, 18.525, 19.013] },
            { name: 'Multi Doc QA', type: 'bar', data: [8.985, 9.493, 19.385, 7.438, 7.838, 18.200, 9.205] },
            { name: 'Code Completion', type: 'bar', data: [39.970, 40.680, 63.970, 43.095, 31.955, 48.100, 65.17] },
            { name: 'Syntetic', type: 'bar', data: [2.803, 2.650, 31.240, 2.527, 1.980, 4.133, 10.100] }
        ]
    }
]