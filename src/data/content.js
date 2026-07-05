// Edit everything about your portfolio's content right here.
// Components just read from this file — no need to touch JSX
// to update text, links, or projects.

export const profile = {
  name: 'Parth Prateek',
  tagline: 'Building ML pipelines & full-stack apps.',
  eyebrow: 'OPEN TO SOFTWARE ENGINEERING & ML ROLES',
  summary:
    "Final-year CS student who trains models as comfortably as I build interfaces — 91%+ accuracy on audio emotion classification, CNNs trained on 2,000+ images, and full-stack projects with React. Currently rounding out the MERN stack to bring the same rigor to production web apps.",
  email: 'parthprateek7033@gmail.com',
  phone: '+91-7011036301',
  github: 'https://github.com/parthprateek',
  linkedin: 'https://linkedin.com/in/parthprateek',
  location: 'New Delhi, India',
  resumeUrl: '/resume.pdf', // put your resume PDF in the /public folder with this name
}

export const stats = [
  { label: 'Emotion Classification Accuracy', value: '91%+' },
  { label: 'Audio Samples Processed', value: '2,800+' },
  { label: 'Images Used to Train CNN', value: '2,000+' },
  { label: 'Land Cover Classes Segmented', value: '6' },
]

export const skills = [
  { category: 'Languages', items: ['Python', 'JavaScript', 'Java', 'C', 'C++'] },
  { category: 'Frontend', items: ['React.js', 'HTML5', 'CSS3', 'Bootstrap'] },
  { category: 'ML / Data Science', items: ['TensorFlow', 'Keras', 'scikit-learn', 'OpenCV', 'Librosa', 'NumPy', 'Pandas'] },
  { category: 'Backend & APIs', items: ['Node.js', 'Express', 'FastAPI', 'REST APIs', 'MongoDB', 'MySQL'] },
  { category: 'Tools & Practices', items: ['Git', 'GitHub', 'VS Code', 'DSA', 'OOP'] },
]

export const projects = [
  {
    title: 'Human Speech Emotion Recognition',
    stack: 'Python · scikit-learn · Librosa · NumPy',
    points: [
      'Engineered an end-to-end ML pipeline to classify 7 emotions from raw voice recordings using MFCC feature extraction.',
      'Preprocessed 2,800 audio samples and trained/evaluated multiple classifiers (SVM, Random Forest, MLP).',
    ],
    metrics: [
      { value: '91%+', label: 'Accuracy' },
      { value: '7', label: 'Emotion classes' },
    ],
  },
  {
    title: 'Plant Disease Detection using Deep Learning',
    stack: 'Python · TensorFlow/Keras · OpenCV · CNN',
    points: [
      'Trained a CNN on 2,000+ labelled plant leaf images to detect early blight, late blight, and healthy crops.',
      'Applied image augmentation and early stopping, reducing overfitting by ~30%.',
    ],
    metrics: [
      { value: '2,000+', label: 'Training images' },
      { value: '-30%', label: 'Overfitting' },
    ],
  },
  {
    title: 'Multi-Task Environmental Monitoring with Satellite Imagery',
    stack: 'Python · PyTorch · U-Net · ResNet50 · OpenCV',
    points: [
      'Built a multi-task framework using U-Net with a pretrained ResNet50 encoder for segmentation, classification, and detection.',
      'Achieved pixel-wise land cover classification across 6 categories on the DeepGlobe dataset.',
    ],
    metrics: [
      { value: '6', label: 'Land cover classes' },
      { value: '3-in-1', label: 'Task model' },
    ],
  },
]

export const education = [
  {
    year: '2022 — 2026',
    title: 'Bachelor of Technology, Computer Science',
    sub: 'Graphic Era University, Dehradun, Uttarakhand',
    score: 'CGPA: 7.38',
  },
  {
    year: '2020 — 2021',
    title: 'Class XII — CBSE (Science)',
    sub: 'D.A.V Public School, Faridabad',
    score: '83.40%',
  },
  {
    year: '2018 — 2019',
    title: 'Class X — CBSE',
    sub: 'D.A.V Public School, Faridabad',
    score: '88.80%',
  },
]
