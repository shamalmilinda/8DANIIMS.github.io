/* =====================================
   WEBSITE CONFIGURATION
===================================== */

const CONFIG = {
  albumsPerPage: 48,

  youtubeURL: "",
};

/* =====================================
   ALBUM DATABASE
===================================== */

const albums = [
  {
    id: 9999999999994,
    title: "Wish You",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBunxZTNsSbTa3vQQ5mDXuMAQe9qDwCKLkLIwOhdLMTwyo?e=gnjI62&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBunxZTNsSbTa3vQQ5mDXuMAQe9qDwCKLkLIwOhdLMTwyo?e=gnjI62&download=1",
    category: "monthly",
    image: "images/poto-274.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.31,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://1drv.ms/f/c/151943d63749d2ee/IgBRZj_yslVPS76TAqxrZpiUARh27JqLHbqDvuk8ZI96v48?e=ZP3LYF",
  },

  {
    id: 9999999999995,
    title: "Alok & Alan Walker - Headlights (feat. KIDDO)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAQtvhXaK-VQoYFzxWy5yAeAdieDBFh6Nr5yqLKP8kRJ9Q?e=vPNoXB&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAQtvhXaK-VQoYFzxWy5yAeAdieDBFh6Nr5yqLKP8kRJ9Q?e=vPNoXB&download=1",
    category: "monthly",
    image: "images/poto-278.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.70,
    files: "02",
    version: "8.1 BETA",
    downloadURL: "https://1drv.ms/f/c/151943d63749d2ee/IgDPMN70tU9DSohyD6AZsDN2AZKydMEQLtKi17GYhmnkXwI?e=f6Nhv3",
  },

  {
    id: 9999999999996,
    title: "Cross The Line",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAU8poUDiRZRqsppjzv-FmHAUUoQ5Gyplktuu904DLWZow?e=3N3V7K&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAU8poUDiRZRqsppjzv-FmHAUUoQ5Gyplktuu904DLWZow?e=3N3V7K&download=1",
    category: "monthly",
    image: "images/poto-273.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.02,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FCross%20The%20Lines%20%5B8D%20ANIIMS%20x%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=KlWNmM&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnREFKWmY4VVdLaVFxd0QtOW56MUo4SkFjeFB0R2RfdHkxdWF3ajZ6TVZtb1dFP2U9S2xXTm1N&ga=1",
  },

  {
    id: 9999999999997,
    title: "Calling it love",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAGAsmXIRTDT7iz6D0hgSOXAbtITFSnTUh9SRpJfDKgWLU?e=PcP973&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAGAsmXIRTDT7iz6D0hgSOXAbtITFSnTUh9SRpJfDKgWLU?e=PcP973&download=1",
    category: "monthly",
    image: "images/poto-272.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.48,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FCalling%20It%20Love%20%5B8D%20ANIIMS%20x%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=arBLbs&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQk4ycE9Pc3BmbFJadzZIaHpaME5Lc0FkZUhnM0IzZDlMaThodFBIUzdvc3FZP2U9YXJCTGJz&ga=1",
  },

  {
    id: 9999999999998,
    title: "Broken heart",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAAAibJRnxBQr_FdAtc6kEHAUqdJTQ3oWVScQ8E4CWOE_c?e=scs7Id&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAAAibJRnxBQr_FdAtc6kEHAUqdJTQ3oWVScQ8E4CWOE_c?e=scs7Id&download=1",
    category: "monthly",
    image: "images/poto-271.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.41,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FBroken%20Heart%20%5B8D%20ANIIMS%20x%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=MNa4ni&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnRDlpVWk5UVhGTlJLTzhvUGhsLVR6V0FmV1NYZ0tXZmw4TTNvbDlQNFhMS2xFP2U9TU5hNG5p&ga=1",
  },

  {
    id: 9999999999999,
    title: "8D ANIIMS FOURTH YEAR CELEBRATION PARTY",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAlyK34cJVlRLao49WXoLw5AR4OzhTjOPGD2s8FukRua1c?e=NJzKLb&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAlyK34cJVlRLao49WXoLw5AR4OzhTjOPGD2s8FukRua1c?e=NJzKLb&download=1",
    category: "celebration",
    image: "images/poto-277.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 93.1,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FSpecial%20Audios%2F8D%20ANIIMS%20Fourth%20Year%20Celebration%20Party&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=ZadVDl&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQW8yZkx2djA5M1JiMGI0bGVOWXJtOEFhcjlFRm44MjJtQllXOUFYV0lRajM0P2U9WmFkVkRs&ga=1",
  },

  {
    id: 10000000000000,
    title: "9PM Your love (Extended mix)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQD6hntQKcFeRoYlVGrrKP0iAWJhbquk3jkDMpsjwCfWmvg?e=OlL4HD&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQD6hntQKcFeRoYlVGrrKP0iAWJhbquk3jkDMpsjwCfWmvg?e=OlL4HD&download=1",
    category: "monthly",
    image: "images/poto-275.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 6.01,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FATB%20x%20Topic%20x%20A7S%20%2D%20Your%20Love%20%289PM%29%20%288D%20ANIIMS%20x%20ANIIMS%20STUDIO%20Extended%20Mix%29&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=4jMLEI&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQlUwd1hYSmVyYVJiMUFqaHgyR1J5Z0FWSzBLS0xiY0NYZ0xjY3g1MnRva3ZrP2U9NGpNTEVJ&ga=1",
  },

  {
    id: 10000000000001,
    title: "Ibiza - no sleep tonight",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAW8_W5A8d1QZaL_EQKYk4XAQhmGLl7lfow71wEHZaoRqU?e=dDDfQK&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAW8_W5A8d1QZaL_EQKYk4XAQhmGLl7lfow71wEHZaoRqU?e=dDDfQK&download=1",
    category: "monthly",
    image: "images/poto-276.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.99,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FIbiza%20%2D%20no%20sleep%20tonight%20%5B8D%20ANIIMS%20x%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=9XiDNq&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQ2R1N2FHRzRvUFE1YURYV2ctWkhULUFlZVhRMWNyTmFlSDJMZXF1QnVMajNZP2U9OVhpRE5x&ga=1",
  },

  {
    id: 10000000000002,
    title: "Bad 4 me",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAoHKKUdwXySa3RpTIp_qKeAaL_0Iu3Nt7m2epmeVNIoyo?e=wlfvYC&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAoHKKUdwXySa3RpTIp_qKeAaL_0Iu3Nt7m2epmeVNIoyo?e=wlfvYC&download=1",
    category: "monthly",
    image: "images/poto-270.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 5.83,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FBAD%204%20ME%20%5B8D%20ANIIMS%20x%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=n2v89c&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQWx1TzVQRWNwcVJZT1MtWlJzZzM5REFZOTB3WE1CN1VCTFR2LVlxdDBidWo0P2U9bjJ2ODlj&ga=1",
  },

  {
    id: 10000000000003,
    title: "All night long",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCAImoMuVWiT56GcF2UbktvAXomd7DJG-twRj5hlKjqogY?e=ma24pG&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCAImoMuVWiT56GcF2UbktvAXomd7DJG-twRj5hlKjqogY?e=ma24pG&download=1",
    category: "monthly",
    image: "images/poto-269.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.07,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FAll%20Night%20Long%20%5B8D%20ANIIMS%20x%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=ssbres&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQUZlbk81bFlWNVNvUEQ1Y3hmanQ5QkFjSTNCZ1FaSXhwdldNQVA0UzU4dlJnP2U9c3NicmVz&ga=1",
  },

  {
    id: 10000000000004,
    title: "A kiss",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCDtGhi-K8rQqgEeGfa2EsDAUzt6Aa_ePDYsxyYqvgTzUA?e=PeCpGS&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCDtGhi-K8rQqgEeGfa2EsDAUzt6Aa_ePDYsxyYqvgTzUA?e=PeCpGS&download=1",
    category: "monthly",
    image: "images/poto-268.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.31,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FA%20Kiss%20%5B8D%20ANIIMS%20x%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=4yFXOg&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQVZlYVB0M3ExX1FJQlA4dkZ2N2VURkFRZWVacFpaQTdHYV91QS1ndUNoc2dBP2U9NHlGWE9n&ga=1",
  },

  {
    id: 10000000000005,
    title: "Yale yale",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAfABMRCJasR7qyjWJtFTjbAW9ikEQ82SVt1zMw6HTCv_A?e=jVina8&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAfABMRCJasR7qyjWJtFTjbAW9ikEQ82SVt1zMw6HTCv_A?e=jVina8&download=1",
    category: "monthly",
    image: "images/poto-267.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.72,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FYale%20Yale%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=veRvXA&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQ1hDZ01YRmV1aVQ0aU5PZkZYT09jckFZMGNUWjJaMjFBcEdBSHpLOHotVVZ3P2U9dmVSdlhB&ga=1",
  },

  {
    id: 10000000000006,
    title: "Falling in love",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDzTD5YasYeRbKk4YTB1SWrAY8rC8eqAAKdbyZ_t0DJqdU?e=syawfu&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDzTD5YasYeRbKk4YTB1SWrAY8rC8eqAAKdbyZ_t0DJqdU?e=syawfu&download=1",
    category: "monthly",
    image: "images/poto-266.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.68,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FFalling%20In%20Love%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=fSgsYB&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQW5fWVdiejU4eVJZNkVGcDdHa1JudEFXZ1Uwc0xabUZDVWxwQTRTRmlQd29jP2U9ZlNnc1lC&ga=1",
  },

  {
    id: 10000000000007,
    title: "Eternally",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBml6THG-RLQqAyqF72AtaTAeyI3SuPaPLTbXTjihCnyeA?e=4Czxnk&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBml6THG-RLQqAyqF72AtaTAeyI3SuPaPLTbXTjihCnyeA?e=4Czxnk&download=1",
    category: "monthly",
    image: "images/poto-265.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.38,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FEternally%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=gl6CF2&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQ2VRMDJwREZ4cVNMRTBZX0V3SGVjTUFZdnhObDQzNEJJZHhfZ0czM3BfVlZFP2U9Z2w2Q0Yy&ga=1",
  },

  {
    id: 10000000000008,
    title: "Dreaming",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBJsmmrABTsQoqWGVD-x9n-AVcmfouDwOrnrczdDNjzMRM?e=aRJkUp&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBJsmmrABTsQoqWGVD-x9n-AVcmfouDwOrnrczdDNjzMRM?e=aRJkUp&download=1",
    category: "monthly",
    image: "images/poto-264.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.97,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FDreaming%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=YbqzCF&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQ1dUODVNVVpObFRLWnJPN1BrNkdkd0FkX050U1o3WFNJRnRoUzFVYnRCSGxzP2U9WWJxekNG&ga=1",
  },
  
  {
    id: 10000000000009,
    title: "Dancing",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAsIWSG5uLkRqFTUvtZ_qsoAY7Jxuds7meQlvx132qC0tk?e=PGgec8&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAsIWSG5uLkRqFTUvtZ_qsoAY7Jxuds7meQlvx132qC0tk?e=PGgec8&download=1",
    category: "monthly",
    image: "images/poto-263.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.50,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FDancing%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=l2pdSR&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQXViTDNxMjItMlRLVmlCa0NBWERkdkFSVWVPN2tXWlRzcDZRUE8tNHo1RUswP2U9bDJwZFNS&ga=1",
  },

  {
    id: 10000000000010,
    title: "All of me",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCHO8q09XSTTZbWa-Y4ppcfAQvGQMEQbOl1oBvbNC6BHnM?e=SSwUWU&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCHO8q09XSTTZbWa-Y4ppcfAQvGQMEQbOl1oBvbNC6BHnM?e=SSwUWU&download=1",
    category: "monthly",
    image: "images/poto-262.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.76,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FAll%20Of%20Me%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=mgAYIZ&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQXZQb0RnQW1mcVJwTVR3V0xPYTlCS0FVOG9keUVhVTRVeDVTS2IybDk4Z2ljP2U9bWdBWUla&ga=1",
  },

  {
    id: 10000000000011,
    title: "8D ANIIMS x ANIIMS STUDIO - Lost 112 (Ultra slowed)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCSQucBWw4nTJZkbd9-0tEGAY05-I6a3ia5Wp-X1CynRFo?e=yfXBJf&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCSQucBWw4nTJZkbd9-0tEGAY05-I6a3ia5Wp-X1CynRFo?e=yfXBJf&download=1",
    category: "monthly",
    image: "images/poto-261.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 5.40,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FSpecial%20Audios%2F8D%20ANIIMS%20RELEASE%2F8D%20ANIIMS%20x%20ANIIMS%20STUDIO%20%2D%20Lost%20112%20%28Ultra%20slowed%29&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=sx5GWX&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQlE2NnBQUGdTbVQ0d0pGM0g2UjZJaEFmLTBTZFVQdnhTemxfUGN1eVU5cGVBP2U9c3g1R1dY&ga=1",
  },

  {
    id: 10000000000012,
    title: "NOX - Saxy Jack",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBTLYR-vtOwT6REevaCv08TAdbOx9DPuOCQG1jpiSCGn9g?e=ea35rg&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBTLYR-vtOwT6REevaCv08TAdbOx9DPuOCQG1jpiSCGn9g?e=ea35rg&download=1",
    category: "monthly",
    image: "images/poto-260.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.78,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FNOX%20%2D%20Saxy%20Jack%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=bMjoDN&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQm9pSHRBZkJKaFNyQzAyRFNweTJfbEFhWEUyOW1JYVFLSk9qYndaUnB3RmxZP2U9Yk1qb0RO&ga=1",
  },

  {
    id: 10000000000013,
    title: "M-T3CK - Lost Control",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBmoFoY0lZ7S6Ro6Aka1DBJAalXNo1T7bAPgMWcY8CRl3E?e=0RevFp&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBmoFoY0lZ7S6Ro6Aka1DBJAalXNo1T7bAPgMWcY8CRl3E?e=0RevFp&download=1",
    category: "monthly",
    image: "images/poto-259.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.32,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FM%2DT3CK%20%2D%20Lost%20Control%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=27oFqb&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnRDRGQUIyVUlmWlFZcHVQbHpuT1p2ekFRdTVPTGlaWnEwTXRNR2hFNUwwbThNP2U9MjdvRnFi&ga=1",
  },

  {
    id: 10000000000014,
    title: "L2o - RITMO DEL SOL",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQD6X-KnoYo2Qa6imWfz5BWWAVeiKinfLGwQIZaEC4oTcBI?e=fGOdty&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQD6X-KnoYo2Qa6imWfz5BWWAVeiKinfLGwQIZaEC4oTcBI?e=fGOdty&download=1",
    category: "monthly",
    image: "images/poto-258.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.50,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FL2o%20%2D%20RITMO%20DEL%20SOL%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=5bhRr5&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQzlSc0h5WXMwTlQ0Ml9zUmNudWYtVEFTVDBDZGhBZXUxTnFyTjlpYXJ5blJjP2U9NWJoUnI1&ga=1",
  },

  {
    id: 10000000000015,
    title: "EYEMAD & SANSEX - Energy",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBEAc5wcxIsTYwX4H1XiP5wAUEwD5SdGxLQWg9l4va02kk?e=mapckO&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBEAc5wcxIsTYwX4H1XiP5wAUEwD5SdGxLQWg9l4va02kk?e=mapckO&download=1",
    category: "monthly",
    image: "images/poto-257.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.31,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FEYEMAD%20%26%20SANSEX%20%2D%20Energy%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=rQtkio&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQmpHUFRZUy12VVFibnNBb2NkOV9ickFWa1NoTlpKTTRLdjlyQ0NIcFlWd0ZFP2U9clF0a2lv&ga=1",
  },

  {
    id: 10000000000016,
    title: "IILO - Got It",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQC2nnm5d3x3QYNsEM547T92ATxtT47q6FdbmJpWcFR7bAw?e=SEsA09&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQC2nnm5d3x3QYNsEM547T92ATxtT47q6FdbmJpWcFR7bAw?e=SEsA09&download=1",
    category: "monthly",
    image: "images/poto-256.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.99,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FIILO%20%2D%20Got%20It%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=rHjTfl&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQ1dLX3ktR0RsM1RKWFp6ZkZ1VHRxc0FhN3lzVHBIQ1AxX04wT3htWEtfVVFVP2U9ckhqVGZs&ga=1",
  },

  {
    id: 10000000000017,
    title: "Vibe Week DJ Party",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDr3FwhBEChR6rWH-TFYNsJAUIv4D3uP9B0-acKnIfkUA0?e=dHVIni&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDr3FwhBEChR6rWH-TFYNsJAUIv4D3uP9B0-acKnIfkUA0?e=dHVIni&download=1",
    category: "celebration",
    image: "images/poto-255.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 87.6,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FSpecial%20Audios%2FVIBE%20WEEK%20DJ%20PARTY%2FVIBE%20WEEK%20VOL%20%2D%2007%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=uUDYpd&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQ0VtU1M0YmxhbVM3NGdNVi1CU1BTQkFSVW5rZzlzZzFodDJaWW1sMV9mdXVJP2U9dVVEWXBk&ga=1",
  },

  {
    id: 10000000000018,
    title: "Vibe Week DJ Party",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDpPIHqa7ipQ51xmzKzejdSAYb2CstFUJPeYmH0UbUi_nQ?e=teoc0b&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDpPIHqa7ipQ51xmzKzejdSAYb2CstFUJPeYmH0UbUi_nQ?e=teoc0b&download=1",
    category: "celebration",
    image: "images/poto-254.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 88.3,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FSpecial%20Audios%2FVIBE%20WEEK%20DJ%20PARTY%2FVIBE%20WEEK%20VOL%20%2D%2006%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=yRB1Zz&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnRE9CUmlyOU9VUFNaV2N3OVJFdURzWUFhTVVGU3dZV3BuVUhpU3pCYWRmWUFrP2U9eVJCMVp6&ga=1",
  },

  {
    id: 10000000000019,
    title: "Vibe Week DJ Party",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBpYfWqxfxtQZaepO_5a3whAZwDBZr0AnDpJKJLU1ITI0o?e=ZPklGK&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBpYfWqxfxtQZaepO_5a3whAZwDBZr0AnDpJKJLU1ITI0o?e=ZPklGK&download=1",
    category: "celebration",
    image: "images/poto-253.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 90,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FSpecial%20Audios%2FVIBE%20WEEK%20DJ%20PARTY%2FVIBE%20WEEK%20VOL%20%2D%2005%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=rIIPJc&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQUZyMXRpWHZfbVRhV0szMzQ3RWZMNkFZNzltVE1RS1I1U3lHb2NJT3hNSC1rP2U9cklJUEpj&ga=1",
  },

  {
    id: 10000000000020,
    title: "Vibe Week DJ Party",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQC-VAG0cd0xSaX9x8mgW3wEAb50JBEdRmrZCN903NgfT18?e=LWz82h&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQC-VAG0cd0xSaX9x8mgW3wEAb50JBEdRmrZCN903NgfT18?e=LWz82h&download=1",
    category: "celebration",
    image: "images/poto-252.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 92.4,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FSpecial%20Audios%2FVIBE%20WEEK%20DJ%20PARTY%2FVIBE%20WEEK%20VOL%20%2D%2004%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=Mr4Joi&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQU1GUFhOQXdkYlFwTmFoMVlyNHZ5OEFUWHVscHBsS3RLVTl6dWY2ei1CZ0cwP2U9TXI0Sm9p&ga=1",
  },

  {
    id: 10000000000021,
    title: "Vibe Week DJ Party",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDmHUCvYEABRqRQ5hjE36itAYUM2EI_oPfvvx5iEptab7k?e=Y0zI1F&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDmHUCvYEABRqRQ5hjE36itAYUM2EI_oPfvvx5iEptab7k?e=Y0zI1F&download=1",
    category: "celebration",
    image: "images/poto-251.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 88,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FSpecial%20Audios%2FVIBE%20WEEK%20DJ%20PARTY%2FVIBE%20WEEK%20VOL%20%2D%2003%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=27bU2e&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQkxwWjRRZ2lFSVJaWkgxdllxN21Md0FSQTVRN3dMa04tbXd6Mzg2dExka2ZNP2U9MjdiVTJl&ga=1",
  },

  {
    id: 10000000000022,
    title: "Vibe Week DJ Party",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCX9Gh8Zp3iRYIEurBizMeNAV-npvQ8C6_N4nCS-KU3ZqM?e=EBA3DY&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCX9Gh8Zp3iRYIEurBizMeNAV-npvQ8C6_N4nCS-KU3ZqM?e=EBA3DY&download=1",
    category: "celebration",
    image: "images/poto-250.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 87.1,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FSpecial%20Audios%2FVIBE%20WEEK%20DJ%20PARTY%2FVIBE%20WEEK%20VOL%20%2D%2002%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=KvvFMO&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnRDQ4N0lKTlZRblI3bWxjWGU4ZHFaa0FZV0ZFYWN1a25KNEtxQWNTaVFhRS00P2U9S3Z2Rk1P&ga=1",
  },

  {
    id: 10000000000023,
    title: "Vibe Week DJ Party",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBwUki6P1xiSI2LcnWU3ClPAfP_93oDHyNMxfZsSvSKilQ?e=Jg1dbl&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBwUki6P1xiSI2LcnWU3ClPAfP_93oDHyNMxfZsSvSKilQ?e=Jg1dbl&download=1",
    category: "celebration",
    image: "images/poto-249.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 89.3,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FSpecial%20Audios%2FVIBE%20WEEK%20DJ%20PARTY%2FVIBE%20WEEK%20VOL%20%2D%2001%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=apaSus&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnRGw5TVhDVDVSbFRaaDVKdkhqc2RxZ0FZOElQcHZGRlZYZXJVVnZzY1cwZXNzP2U9YXBhU3Vz&ga=1",
  },

  {
    id: 10000000000024,
    title: "8D ANIIMS x ANIIMS STUDIO - Death of death",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCYv9FklNJLTKoCzY-HywFnAQZo2GdRQH3yzvpiWwYfEcw?e=dvBNNn&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCYv9FklNJLTKoCzY-HywFnAQZo2GdRQH3yzvpiWwYfEcw?e=dvBNNn&download=1",
    category: "monthly",
    image: "images/poto-248.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 5.85,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FSpecial%20Audios%2F8D%20ANIIMS%20RELEASE%2F8D%20ANIIMS%20x%20ANIIMS%20STUDIO%20%2D%20Death%20of%20death&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=ZddIqQ&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnRG1MVTk0R1hDbFM1dHBoWDVCbWpWekFRcjVSZi1kSm9KV082ekM1QUd1OWdJP2U9WmRkSXFR&ga=1",
  },

  {
    id: 10000000000025,
    title: "8D ANIIMS x ANIIMS STUDIO - Alone at down",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDHY-ZhsZVhR5_9yQLbiIWZAcYS75cZf0ffoOWfppIIZec?e=kKTf1d&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDHY-ZhsZVhR5_9yQLbiIWZAcYS75cZf0ffoOWfppIIZec?e=kKTf1d&download=1",
    category: "monthly",
    image: "images/poto-247.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 5.6,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FSpecial%20Audios%2F8D%20ANIIMS%20RELEASE%2F8D%20ANIIMS%20x%20ANIIMS%20STUDIO%20%2D%20Alone%20at%20down&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=A1sCCn&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQTBnaUdzeWZ0VVI1Rkc0dTdEMlp5ekFWTmp2U2ZqS1BFRUdPTnlGTmpKT29JP2U9QTFzQ0Nu&ga=1",
  },

  {
    id: 10000000000026,
    title: "8D ANIIMS x ANIIMS STUDIO - Loast 112 (Emergency version)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAppUf0qXiLTb3tQQFcoXDmAey9ksHK_HHnMUF1YMeVxXQ?e=v8YriO&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAppUf0qXiLTb3tQQFcoXDmAey9ksHK_HHnMUF1YMeVxXQ?e=v8YriO&download=1",
    category: "monthly",
    image: "images/poto-246.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 5.68,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FSpecial%20Audios%2F8D%20ANIIMS%20RELEASE%2F8D%20ANIIMS%20x%20ANIIMS%20STUDIO%20%2D%20Lost%20112%20%5BEMERGENCY%20VERSION%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=GWQ2as&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQjllNzIxRWs1WVFKcU5zV3MwNVR4TkFhMGEyM1BZV3Z1X1l3M29vb2duNWFnP2U9R1dRMmFz&ga=1",
  },

  {
    id: 10000000000027,
    title: "VISERLE x PRIMITE - ALL DRIFTER",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBlW6kY2yY9QZ_cYjyjYtfUAQFDu9_gwvvylxccCbPJUDU?e=uXgI9c&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBlW6kY2yY9QZ_cYjyjYtfUAQFDu9_gwvvylxccCbPJUDU?e=uXgI9c&download=1",
    category: "monthly",
    image: "images/poto-245.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.80,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FVISERLE%20x%20PRIMITE%20%2D%20ALL%20DRIFTER%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=T05xqh&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQ1JPRGF5RWlrUVE0YzV3eHZHMmZ6MkFlclpOUmhBZkRNOW8tU0M2c2k4cS00P2U9VDA1eHFo&ga=1",
  },

  {
    id: 10000000000028,
    title: "MIKE WILLIAMS x BROOKS x WHAT EVA - Illusion",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDYUuU-zJPPQZLcPb-bY6-yAeYDd8OaEt2BJaoh2_yTc_Y?e=5qFGYl&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDYUuU-zJPPQZLcPb-bY6-yAeYDd8OaEt2BJaoh2_yTc_Y?e=5qFGYl&download=1",
    category: "monthly",
    image: "images/poto-244.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 5.39,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FMIKE%20WILLIAMS%20x%20BROOKS%20x%20WHAT%20EVA%20%2D%20Illusion%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=uvPTIi&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnRHVOM1g3dmstcVQ2amVkTXd6Nkh0YkFRbDNfam9PZEJiWkNsWjBMUW1IRHVrP2U9dXZQVElp&ga=1",
  },

  {
    id: 10000000000029,
    title: "Eternxlkz - SYSTEM (Slowed _ Reverb)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQA8Z-CiVvUPRrL-i0CEdTzVAXkJ26LOjziFcD2GOEE3zlA?e=VC4x2c&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQA8Z-CiVvUPRrL-i0CEdTzVAXkJ26LOjziFcD2GOEE3zlA?e=VC4x2c&download=1",
    category: "monthly",
    image: "images/poto-243.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.98,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FEternxlkz%20%2D%20SYSTEM%20%28Slowed%20%5F%20Reverb%29%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=Sb2vFQ&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQzI5UGpxT09qTFJyMm0yNU5DYTNDcUFiRFMzT3hsNWFRakMybzdLRndpZUFBP2U9U2IydkZR&ga=1",
  },

  {
    id: 10000000000030,
    title: "Close Eyes",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQA_6Lrpdnk5QZOGAZJwN58gAeVu8gJZvafZd9CgOi5jRkg?e=30AZ0r&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQA_6Lrpdnk5QZOGAZJwN58gAeVu8gJZvafZd9CgOi5jRkg?e=30AZ0r&download=1",
    category: "monthly",
    image: "images/poto-242.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.55,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FClose%20Eyes%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=xCiDBL&migratedtospo=true&wdCid=&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQllDa1A4ZW9aVFFaeVBaRG4tazlVM0FZZ252cm9tMzN6UkFRV0QzY3NLdWxBP2U9eENpREJM&ga=1",
  },

  {
    id: 10000000000031,
    title: "AZURITE - endless",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQD84AvkYkFSRbjMp0SREDZuAU-LnawIO9ppIRZGhK23QU8?e=wRRwmT&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQD84AvkYkFSRbjMp0SREDZuAU-LnawIO9ppIRZGhK23QU8?e=wRRwmT&download=1",
    category: "monthly",
    image: "images/poto-240.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.22,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FAZURITE%20%2D%20endless%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=OZzL5I&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQS13c2VVVF9vR1NhRWJOcnk3ZHBmYkFhc0lVU1BxZ21sWUU3SHV6M21XQmxNP2U9T1p6TDVJ&ga=1",
  },

  {
    id: 10000000000032,
    title: "clarity. - no time to waste",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBpHvQnlge6RIDknYKYlRTbASwBpfMruvVXyNL4_34JWcE?e=X6hpJg&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBpHvQnlge6RIDknYKYlRTbASwBpfMruvVXyNL4_34JWcE?e=X6hpJg&download=1",
    category: "monthly",
    image: "images/poto-241.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.21,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2Fclarity%2E%20%2D%20no%20time%20to%20waste%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=G1I7lM&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQVVQOFcwaTVzN1RaNld4VlBUYktlUUFXanBQc2txLTZQUEZZR2luZ29DMGJNP2U9RzFJN2xN&ga=1",
  },

  {
    id: 10000000000032,
    title: "Topic - Lucid Dream",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBbDeVaG5F8RbR4xw_vNBMIAd7YYLQe2mQz3haajNe2rKc?e=RWqnl5&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBbDeVaG5F8RbR4xw_vNBMIAd7YYLQe2mQz3haajNe2rKc?e=RWqnl5&download=1",
    category: "monthly",
    image: "images/poto-238.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.88,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FTopic%20%2D%20Lucid%20Dream%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=509kSI&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQXFsbVcxOUxMcVE2S2piS3EtcHgxNEFXZ3pzbGx5RlJJZU9mS29sX3pVdkRVP2U9NTA5a1NJ&ga=1",
  },

  {
    id: 10000000000033,
    title: "bxkq, h6itam - MI RESPIRAR",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBDUI1RtE2ERbPsGXQ6dIsZAWtTYW5YIi6iXxblBitYAnM?e=VU3ZZm&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBDUI1RtE2ERbPsGXQ6dIsZAWtTYW5YIi6iXxblBitYAnM?e=VU3ZZm&download=1",
    category: "monthly",
    image: "images/poto-237.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 2.35,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2Fbxkq%2C%20h6itam%20%2D%20MI%20RESPIRAR%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=K5bWi2&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQzNxanBfM0RXR1FxQkJ1SGhZWWtrbUFjaUIya09rTlEzNk1Mb25RX1lVbUJnP2U9SzViV2ky&ga=1",
  },

  {
    id: 10000000000034,
    title: "bxkq, axeos - SABE QUEBRAR",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCEgCzIlTl-TYsjQLyP3piZAUJPOGc3xjiSNC55fVwfKqk?e=8zeJUN&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCEgCzIlTl-TYsjQLyP3piZAUJPOGc3xjiSNC55fVwfKqk?e=8zeJUN&download=1",
    category: "monthly",
    image: "images/poto-236.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 2.84,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2Fbxkq%2C%20axeos%20%2D%20SABE%20QUEBRAR%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=FiPOOf&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQjQwcXB2LVZxWVRKRHVPWkc5dlUyckFaWHpWNzlrTHlVbzRRelpDVG1RTkxjP2U9RmlQT09m&ga=1",
  },

  {
    id: 10000000000035,
    title: "bxkq - LUZ ROJA",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCWE8YmRFYEQJ6Jnn8TrE-JAT2GKnClyPBvSqqQHU5RvBg?e=9scfb7&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCWE8YmRFYEQJ6Jnn8TrE-JAT2GKnClyPBvSqqQHU5RvBg?e=9scfb7&download=1",
    category: "monthly",
    image: "images/poto-235.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 2.91,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2Fbxkq%20%2D%20LUZ%20ROJA%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=Ebhmdf&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQzNpcC13dW5JVFRJcEJTd0EtYU4yY0FjSFNCZ05rczJBR2JpTkpQd2Qxbm0wP2U9RWJobWRm&ga=1",
  },

  {
    id: 10000000000036,
    title: "2026 NEW YEAR FESTIVAL CELEBRATION DJ PARTY",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQB4KMiD-lEZQZFPHkV_Qi92AcREoUNmrcrf4ZR4zWngiGA?e=7mtfrM&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQB4KMiD-lEZQZFPHkV_Qi92AcREoUNmrcrf4ZR4zWngiGA?e=7mtfrM&download=1",
    category: "celebration",
    image: "images/poto-239.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 82,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FSpecial%20Audios%2F2026%20NEW%20YEAR%20FESTIVAL%20CELEBRATION%20DJ%20PARTY%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=wb4KlV&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnRFVpV0tEVWx4Z1I1dXgtQWtDMnJLZEFTX2xIVDdadW1qR3p2M1h1Ukk4YzB3P2U9d2I0S2xW&ga=1",
  },

  {
    id: 10000000000037,
    title: "bxkq - LAS HORAS (Brazilian Funk)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAT3ZFMncw2Tqb03Q3eWpxQAe70lOgwDDqqrXqgHSu6BKc?e=fXZaiT&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAT3ZFMncw2Tqb03Q3eWpxQAe70lOgwDDqqrXqgHSu6BKc?e=fXZaiT&download=1",
    category: "monthly",
    image: "images/poto-234.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 2.57,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2Fbxkq%20%2D%20LAS%20HORAS%20%28Brazilian%20Funk%29%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=GBVNqf&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQmR4cVBLdGd1Q1JvTWwwdHdqdXNPbkFaOV9tTUQ5ZElyN29HN0FvYzVJMGdNP2U9R0JWTnFm&ga=1",
  },

  {
    id: 10000000000038,
    title: "bxkq - BAILA MEJOR",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBBE3QAl5yYQZQp6kPvzamNAWDV4JP8TtVpP5nC_9S7yrQ?e=M7YMcC&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBBE3QAl5yYQZQp6kPvzamNAWDV4JP8TtVpP5nC_9S7yrQ?e=M7YMcC&download=1",
    category: "monthly",
    image: "images/poto-233.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.27,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2Fbxkq%20%2D%20BAILA%20MEJOR%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=khlyGs&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQ0otVUhtUzdHMFRKb01EUzdMWFpKd0FjRUlQNV8wZ25IeUZaZ0duTVdNVXZrP2U9a2hseUdz&ga=1",
  },

   {
    id: 10000000000039,
    title: "Psychø & Kevin Havis - Universe",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQB9nVlM8UktQYAwOOknTlfrAVr0ZO2-Xo5UlX0aTqH2vHM?e=Ld990C&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQB9nVlM8UktQYAwOOknTlfrAVr0ZO2-Xo5UlX0aTqH2vHM?e=Ld990C&download=1",
    category: "monthly",
    image: "images/poto-229.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.06,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FPsych%C3%B8%20%26%20Kevin%20Havis%20%2D%20Universe%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=zCafCz&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnRHRjQURObS0zbVE0T1Ntd3lyNWl6d0FiYjQ0WnVBT3RHbjA4RlljYTJ4TDNrP2U9ekNhZkN6&ga=1",
  },

   {
    id: 10000000000040,
    title: "Psychø & Muizaik - Unconscious",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAVGzETrLBQSJ4Ydt2Fq6rxAfkB8XeOTqqc-m-J9A6VGtQ?e=KPLIHc&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAVGzETrLBQSJ4Ydt2Fq6rxAfkB8XeOTqqc-m-J9A6VGtQ?e=KPLIHc&download=1",
    category: "monthly",
    image: "images/poto-230.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.23,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FPsych%C3%B8%20%26%20Muizaik%20%2D%20Unconscious%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=Fl6afS&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnRHBEbzFDblNMWVJiMkVXUEZOZjNYWEFRUjdmYjRvN2FKVG1tZk9WcUVIRkRjP2U9Rmw2YWZT&ga=1",
  },

  {
    id: 10000000000041,
    title: "8D ANIIMS x ANIIMS STUDIO - Lost 112",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDl3_r0hcm7QoseGmSx5KulAei7tBmRfNVgxwarccgs8Rg?e=a2WSyE&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDl3_r0hcm7QoseGmSx5KulAei7tBmRfNVgxwarccgs8Rg?e=a2WSyE&download=1",
    category: "monthly",
    image: "images/poto-232.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.54,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FSpecial%20Audios%2F8D%20ANIIMS%20RELEASE%2F8D%20ANIIMS%20x%20ANIIMS%20STUDIO%20%2D%20Lost%20112&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=13ZAOX&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnREVGdjl1QzhIX1RKYlQ4eW0wVmxndEFVaERXbXRHSHV4ZnQ2TWhwTkgyZ0tRP2U9MTNaQU9Y&ga=1",
  },

  {
    id: 10000000000042,
    title: "Psychø - Think About",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDTSNSXBN3mSZQkgSNCmLqnAXqPGn-PNihoy4B6FkgXL5U?e=6kCG01&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDTSNSXBN3mSZQkgSNCmLqnAXqPGn-PNihoy4B6FkgXL5U?e=6kCG01&download=1",
    category: "monthly",
    image: "images/poto-228.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 5.96,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FPsych%C3%B8%20%2D%20Think%20About%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=VZW22M&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnRHM2ckdIb3VGd1M1MHRzTV8wZ1YxNkFhdld4NFQyOWFrbExpeFRHV3ZnR0lFP2U9VlpXMjJN&ga=1",
  },

  {
    id: 10000000000043,
    title: "Psychø - Stayin' Up",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAJ6Hs1kJxgQpYaarLZlYPYATBwGESrLR-LNIEKX24xf1I?e=xONsHU&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAJ6Hs1kJxgQpYaarLZlYPYATBwGESrLR-LNIEKX24xf1I?e=xONsHU&download=1",
    category: "monthly",
    image: "images/poto-227.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 5.96,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FPsych%C3%B8%20%2D%20Stayin%27%20Up%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=bA1hUi&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQk9xWmoyRW96VlFwWXdQMWpQc19OTkFZVXhDYWJncVJUWlplMHhfYkljUXhnP2U9YkExaFVp&ga=1",
  },

  {
    id: 10000000000044,
    title: "2025 HAUNTED HIT 10",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDlv6KEOpXWS5Il_AzgJOH7AeEkbCNAodcgXGPR0b7JUrM?e=stcvEg&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDlv6KEOpXWS5Il_AzgJOH7AeEkbCNAodcgXGPR0b7JUrM?e=stcvEg&download=1",
    category: "celebration",
    image: "images/poto-231.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 34,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FSpecial%20Audios%2F2025%20HAUNTED%20HITS%2010%20%5B8D%20ANIIMS%20x%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=K0KqgP&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQ2hXMVlHLTZQWVNvWGVuUXdwSHlLYkFTdnpldFN2ZEpNLVh0NW1jU3NqcVYwP2U9SzBLcWdQ&ga=1",
  },

  {
    id: 10000000000045,
    title: "Psychø - Poet",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBiJKwuPh49Rp7SyjmkBeJ8ATj5v0Jzm3hvkJB2GZYx1O0?e=iMU8dD&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBiJKwuPh49Rp7SyjmkBeJ8ATj5v0Jzm3hvkJB2GZYx1O0?e=iMU8dD&download=1",
    category: "monthly",
    image: "images/poto-225.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.86,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FPsych%C3%B8%20%2D%20Poet%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=GSXug5&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQnhBX3RMcXlPRVRJOWZYQWdFdl9yc0FWVG5Db1h3dkp6VzA4SzdHWHJlVURjP2U9R1NYdWc1&ga=1",
  },

  {
    id: 10000000000046,
    title: "Psychø - Look At Me",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQC21f89I1sdR4yGiKd2yYEAAfDMXUWcY1vzH7rOazj09rc?e=6c50OD&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQC21f89I1sdR4yGiKd2yYEAAfDMXUWcY1vzH7rOazj09rc?e=6c50OD&download=1",
    category: "monthly",
    image: "images/poto-224.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.06,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FPsych%C3%B8%20%2D%20Look%20At%20Me%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=3JELiz&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQUdVaGg2Tms1SVE2eTZORGEyYTUxNkFiN19zZGo4aGp6YlJsZkxVOXAwbmpJP2U9M0pFTGl6&ga=1",
  },

  {
    id: 10000000000047,
    title: "Psychø - Gee Thing",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQD4iMTIMmogS453Mjo0wPoXAfruIG5SLsIyGiz52dQZa9Q?e=gb4LqS&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQD4iMTIMmogS453Mjo0wPoXAfruIG5SLsIyGiz52dQZa9Q?e=gb4LqS&download=1",
    category: "monthly",
    image: "images/poto-223.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.77,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FPsych%C3%B8%20%2D%20Gee%20Thing%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=P6Z2ah&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQ1dFdE9YdHVHbFJicHJmV3ozQ3lXM0FhM0tVLWJCRVpZVHE5N1hPZkUzWjRZP2U9UDZaMmFo&ga=1",
  },

   {
    id: 10000000000047,
    title: "KORDHELL x MAJED - EVENT HORIZON [Remake]",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBL5WJJPX13TKMoYAmcc6gKAU2wfPaD7V2JIbEJI5dlcUM?e=tAJJnu&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBL5WJJPX13TKMoYAmcc6gKAU2wfPaD7V2JIbEJI5dlcUM?e=tAJJnu&download=1",
    category: "monthly",
    image: "images/poto-222.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.14,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FKORDHELL%20x%20MAJED%20%2D%20EVENT%20HORIZON%20%5BRemake%5D%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=ifW3gb&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQVE0bnM0TkpHY1FMV2R4Uzc1dXNSNUFmWC14X011X2hWRGt1N21OajJTUnNVP2U9aWZXM2di&ga=1",
  },

  {
    id: 10000000000048,
    title: "KORDHELL x MAJED - EVENT HORIZON",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCybHZEGJNYRZmo8JXT_E09AScCmOwK5nytlKTH0Vpca9U?e=BtGoGK&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCybHZEGJNYRZmo8JXT_E09AScCmOwK5nytlKTH0Vpca9U?e=BtGoGK&download=1",
    category: "monthly",
    image: "images/poto-221.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.17,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FKORDHELL%20x%20MAJED%20%2D%20EVENT%20HORIZON%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=W76oIw&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQ2xaMTBPOWd6VVRxRVY3U1VYMDFnNEFSS09pQzBCY3ZZSWxYX2dtLVo4dDFjP2U9Vzc2b0l3&ga=1",
  },

  {
    id: 10000000000049,
    title: "8D ANIIMS Third Year Celebration Party",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBP8JrVs-BSQ69vFx5xU-L8AZV4TzXfRHEkvWY_2LVVqWk?e=SRjKyI&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBP8JrVs-BSQ69vFx5xU-L8AZV4TzXfRHEkvWY_2LVVqWk?e=SRjKyI&download=1",
    category: "celebration",
    image: "images/poto-220.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 91.8,
    files: "02",
    version: "0.5.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FSpecial%20Audios%2F8D%20ANIIMS%20Third%20Year%20Celebration%20Party&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=VxbB0B&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnREh3blQxbUNnRVM1Q3BjUWd1N3dja0FSemR2RXM5RVBYX2RTNElFWmRsQnlnP2U9VnhiQjBC&ga=1",
  },

  {
    id: 10000000000050,
    title: "Eternxlkz - SLAY 2",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDzUG2u-wyaR7V89kwwRJGdAbG81qUIt9uZw-WpeQyUlx8?e=ucgVWs&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDzUG2u-wyaR7V89kwwRJGdAbG81qUIt9uZw-WpeQyUlx8?e=ucgVWs&download=1",
    category: "monthly",
    image: "images/poto-219.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.45,
    files: "02",
    version: "0.5.2",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FEternxlkz%20%2D%20SLAY%202%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=lMc6v5&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQVV3Q3hmZ19WaFJiV3psemJWNkpjZUFZZE0wLUlNeEtDT1I4SXJZelRKVS1zP2U9bE1jNnY1&ga=1",
  },

  {
    id: 10000000000051,
    title: "Eternxlkz - SENTE MAIS",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDHund6IDboT41zL8YFkzNQAcupc_k_JkkwFJtMYBsOr5Y?e=7d2w3q&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDHund6IDboT41zL8YFkzNQAcupc_k_JkkwFJtMYBsOr5Y?e=7d2w3q&download=1",
    category: "monthly",
    image: "images/poto-218.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.01,
    files: "02",
    version: "0.5.2",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FEternxlkz%20%2D%20SENTE%20MAIS%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=83WGcW&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0lnQTNwR3VnckRmYlFZZXliX1NPYTh4WkFTX0tDczR1YTVaT0ZGWmhCb1V6RnVvP2U9ODNXR2NX&ga=1",
  },

  {
    id: 10000000000052,
    title: "Eternxlkz - SENTE MAIS (Slowed _ Reverb)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQD_XwN8MuyjQ56TMT6OYuoFAccBT54PwwyoUPkEV3CIrBs?e=S0yQXB&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQD_XwN8MuyjQ56TMT6OYuoFAccBT54PwwyoUPkEV3CIrBs?e=S0yQXB&download=1",
    category: "monthly",
    image: "images/poto-217.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.34,
    files: "02",
    version: "0.5.2",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FEternxlkz%20%2D%20SENTE%20MAIS%20%28Slowed%20%5F%20Reverb%29%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=lVl7V9&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VwOE16QXhGRmZoSHRIRnZTOXVpR3A4Qk1oRnh1bGJOYVhUbDVSZV9PS21GVlE%5FZT1sVmw3Vjk&ga=1",
  },

  {
    id: 10000000000053,
    title: "Eternxlkz - ROMANO",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCNVfdqhA3CT4A-LVOWydalAdtLrP7t7xfOOkf0Lfcqspw?e=kvphcC&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCNVfdqhA3CT4A-LVOWydalAdtLrP7t7xfOOkf0Lfcqspw?e=kvphcC&download=1",
    category: "monthly",
    image: "images/poto-216.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.61,
    files: "02",
    version: "0.5.2",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FEternxlkz%20%2D%20ROMANO%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=pIyiec&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VqVXRZVVBRV3E1TXVyVVNrLVNQLVlJQlNwUXVJbDJoVU4wZjhKaHlvWmZXV1E%5FZT1wSXlpZWM&ga=1",
  },

  {
    id: 10000000000054,
    title: "Eternxlkz - Nada Sem Pero",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQA5Jpah3Mv_TpHeVo4_-iWOASnvOA-vpsdkOEJE_95Q_J4?e=KCxdRE&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQA5Jpah3Mv_TpHeVo4_-iWOASnvOA-vpsdkOEJE_95Q_J4?e=KCxdRE&download=1",
    category: "monthly",
    image: "images/poto-215.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.78,
    files: "02",
    version: "0.5.2",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FEternxlkz%20%2D%20Nada%20Sem%20Pero%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=N8X2O3&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VwSk55bmN3SHRKS2dBcWZPZFV4bzhVQkwybkZCS0xmN3VoSGMwMU9HOGpsSUE%5FZT1OOFgyTzM&ga=1",
  },

  {
    id: 10000000000055,
    title: "Eternxlkz - Nada Baddie",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCeMGe0_6fRT5-BVpuEBrzbAZrNeLV-ZzwSLIoaxZaSMWk?e=6hKfZC&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCeMGe0_6fRT5-BVpuEBrzbAZrNeLV-ZzwSLIoaxZaSMWk?e=6hKfZC&download=1",
    category: "monthly",
    image: "images/poto-214.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.28,
    files: "02",
    version: "0.5.2",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FEternxlkz%20%2D%20Nada%20Baddie%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=wxTmBm&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0V0Z3prQmU4ZlRkQW9pLVo5M0I2S3hNQmtrSU1XTjVsUkNMYXNZSGNtMEtNT0E%5FZT13eFRtQm0&ga=1",
  },

  {
    id: 10000000000056,
    title: "Eternxlkz - DRESS 2",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQC51NIo64s_TIfuxCUJbZ23AbXI2850DI8LILod6emKXEU?e=6b512H&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQC51NIo64s_TIfuxCUJbZ23AbXI2850DI8LILod6emKXEU?e=6b512H&download=1",
    category: "monthly",
    image: "images/poto-213.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.50,
    files: "02",
    version: "0.5.2",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FEternxlkz%20%2D%20DRESS%202%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=8bQzd1&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0V1STQyUW9Manp0TnFDVUZ1NVRxSi00QkprYzFxdjRYNHdoeUtiT09HLS1QS1E%5FZT04YlF6ZDE&ga=1",
  },

  {
    id: 10000000000057,
    title: "Eternxlkz - ABUSE",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQB8NHGvfbfsSY7qhlaAzJGRAe0GP8jtjHFxNygGwdayoHw?e=92eyt0&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQB8NHGvfbfsSY7qhlaAzJGRAe0GP8jtjHFxNygGwdayoHw?e=92eyt0&download=1",
    category: "monthly",
    image: "images/poto-212.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.98,
    files: "02",
    version: "0.5.2",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FEternxlkz%20%2D%20ABUSE%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=QGWJ7E&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0V1VkxIOExTN0NwTnZGVHJJVHBGb3dFQnl0QWxlRVJ5R0syVm5pMllsdW40Unc%5FZT1RR1dKN0U&ga=1",
  },

  {
    id: 10000000000058,
    title: "T _ Sugah, Eddy Don't Sail _ Scrufizzer - On _ On",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBBLvR5zAUwRaaZIGh-PPZBARonnkYnssiStWjdM2BScG8?e=ZFtvNn&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBBLvR5zAUwRaaZIGh-PPZBARonnkYnssiStWjdM2BScG8?e=ZFtvNn&download=1",
    category: "monthly",
    image: "images/poto-210.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.45,
    files: "02",
    version: "0.5.2",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FT%20%5F%20Sugah%2C%20Eddy%20Don%27t%20Sail%20%5F%20Scrufizzer%20%2D%20On%20%5F%20On%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=I2IQl0&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VuYThQSlM2TWxWRHJYR2dOOVNOTzd3QkUxcUprNzRKNVR0RmdSOHBLOG94c1E%5FZT1JMklRbDA&ga=1",
  },

  {
    id: 10000000000059,
    title: "RAIZHELL - KRUSH TO KILL (SPED UP)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDzceGD3ErESKn3egxo_x5QAU3QD50GKtILhcJM_godaug?e=BFSg7z&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDzceGD3ErESKn3egxo_x5QAU3QD50GKtILhcJM_godaug?e=BFSg7z&download=1",
    category: "monthly",
    image: "images/poto-209.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.66,
    files: "02",
    version: "0.5.2",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FRAIZHELL%20%2D%20KRUSH%20TO%20KILL%20%28SPED%20UP%29%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=fDzc85&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VtaktpV3gzVFlSTmtfMGpMMFVGSExNQjZodmlaMkRXekdkNmFwaFlKbFp6VHc%5FZT1mRHpjODU&ga=1",
  },

  {
    id: 10000000000060,
    title: "My Oh My (BLVCK COBRV, B Martin, Capri Everitt, Slap Mage Cover)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCL7xNI5oPaSYS6BtX7HPOQARQnysqRQNDi7AEwFtubgOo?e=IteZrq&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCL7xNI5oPaSYS6BtX7HPOQARQnysqRQNDi7AEwFtubgOo?e=IteZrq&download=1",
    category: "monthly",
    image: "images/poto-208.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.70,
    files: "02",
    version: "0.5.2",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FMy%20Oh%20My%20%28BLVCK%20COBRV%2C%20B%20Martin%2C%20Capri%20Everitt%2C%20Slap%20Mage%20Cover%29%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=zIzw9T&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VoSm45czFCN0VwQnB5d2hKUThUQlJrQlJDcXhEUGVyUTdRd2J3Mk1DUWNLc0E%5FZT16SXp3OVQ&ga=1",
  },

  {
    id: 10000000000061,
    title: "6YNTHMANE, LXGHTXNG - FINA LANA",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQB4vLXtoEU0Ronb-o77KfRpAUYMjpGbZr-ACnFG9LhYEKo?e=rn0qQI&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQB4vLXtoEU0Ronb-o77KfRpAUYMjpGbZr-ACnFG9LhYEKo?e=rn0qQI&download=1",
    category: "monthly",
    image: "images/poto-207.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 2.26,
    files: "02",
    version: "0.5.2",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FVersion%20Remake%2F6YNTHMANE%2C%20LXGHTXNG%20%2D%20FINA%20LANA%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=bz6Sd5&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VrSE9ldjRxQjV4R2tsYkZPejFZQkw4QkhqbVNFZ1cyRFRESU1CMlFqZHNCSmc%5FZT1iejZTZDU&ga=1",
  },

  {
    id: 10000000000062,
    title: "STEREO LOVE FUNK",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQB7JZVn6uRITboe3Em05ylUATHQKTesJQd0a7fYAOeZ0vM?e=qdVh4Q&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQB7JZVn6uRITboe3Em05ylUATHQKTesJQd0a7fYAOeZ0vM?e=qdVh4Q&download=1",
    category: "monthly",
    image: "images/poto-206.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.19,
    files: "02",
    version: "0.5.2",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FVersion%20Remake%2FSTEREO%20LOVE%20FUNK%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=BcZMZm&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VpZjc1WU5WRlExUHFQMjd4aUpOMWdJQk5QeVF0QzB0SG96UHl5RkRGeGp6eGc%5FZT1CY1pNWm0&ga=1",
  },

  {
    id: 10000000000063,
    title: "ODNOGO ULTRAFUNK - Tatiana Kurtukova (Jerber lazaro Remix)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCfBP97uf8ETKMBrSNCXdIdAcYlWcsmrBSreFvFt4YFEdo?e=HSnaoR&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCfBP97uf8ETKMBrSNCXdIdAcYlWcsmrBSreFvFt4YFEdo?e=HSnaoR&download=1",
    category: "monthly",
    image: "images/poto-205.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.20,
    files: "02",
    version: "0.5.2",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FVersion%20Remake%2FODNOGO%20ULTRAFUNK%20%2D%20Tatiana%20Kurtukova%20%28Jerber%20lazaro%20Remix%29%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=dKsatB&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VuWnZNNmxvTGtOTmhNN3JocXg0aG9rQm0zc0lWVTNYaXh1RzZCd09KaThZeVE%5FZT1kS3NhdEI&ga=1",
  },

  {
    id: 10000000000064,
    title: "FUNK MI CAMINO",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBrLEgc1mYiS4bT1X_VaXDZATta-Em59v6iN5HPqLtlZZ4?e=daXbhR&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBrLEgc1mYiS4bT1X_VaXDZATta-Em59v6iN5HPqLtlZZ4?e=daXbhR&download=1",
    category: "monthly",
    image: "images/poto-204.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 2.32,
    files: "02",
    version: "0.5.2",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FVersion%20Remake%2FFUNK%20MI%20CAMINO%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=nEsBkK&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VtMGF2bWlHOHZ0THV3T0R3SDJEa2pNQndlOXBidUc5NC1YdmUyQmdxdmlRaFE%5FZT1uRXNCa0s&ga=1",
  },

  {
    id: 10000000000065,
    title: "Ariis, Yb Wasg'ood - LUNA BALA (Slowed)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQD_-RW-7nHoRqqNiUcPBDnaAZ0yngpduegejM2XDGY47lg?e=6Oyg90&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQD_-RW-7nHoRqqNiUcPBDnaAZ0yngpduegejM2XDGY47lg?e=6Oyg90&download=1",
    category: "monthly",
    image: "images/poto-203.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.26,
    files: "02",
    version: "0.5.2",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FVersion%20Remake%2FAriis%2C%20Yb%20Wasg%27ood%20%2D%20LUNA%20BALA%20%28Slowed%29%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=Dm77tE&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VpcTZtN19weHZKTXFtMjkwN0tmRVU4QnBQa25aVU9ZQ1ZMdjM2U054c2pJZUE%5FZT1EbTc3dEU&ga=1",
  },

  {
    id: 10000000000066,
    title: "LOS VOLTAJE",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBNzgr4uNsRSIenag01IeFDAQstPdpa8pmYIhizddIaGfA?e=0yynuf&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBNzgr4uNsRSIenag01IeFDAQstPdpa8pmYIhizddIaGfA?e=0yynuf&download=1",
    category: "monthly",
    image: "images/poto-202.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 2.69,
    files: "02",
    version: "0.5.2",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FVersion%20Remake%2FLOS%20VOLTAJE%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=jiaE7L&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VpNm1sa3dMN0pCRnZfclh4TVUySDFBQk1kS0lEY1I4bkdZeFY5dkhmWVZtMHc%5FZT1qaWFFN0w&ga=1",
  },

  {
    id: 10000000000067,
    title: "Elley Duhé - MONEY ON THE DASH (97Kickstvr Remix)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQC3Z994vj3FSIEV2AhsxbxyAeMpnLv7PXuaA6Huip0wCRA?e=URDZuc&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQC3Z994vj3FSIEV2AhsxbxyAeMpnLv7PXuaA6Huip0wCRA?e=URDZuc&download=1",
    category: "monthly",
    image: "images/poto-201.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.36,
    files: "02",
    version: "0.5.2",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FElley%20Duh%C3%A9%20%2D%20MONEY%20ON%20THE%20DASH%20%2897Kickstvr%20Remix%29%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=Y2JpyX&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VuM3BoUDdqc1J4RWtJQzFVX3d1SWpZQmViT0xlWlFMNV9mcHlseEl6ZjdxZlE%5FZT1ZMkpweVg&ga=1",
  },

  {
    id: 10000000000068,
    title: "DEVI - My Feeling",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDGMxHN5OoeS72PPKeG_msKAZLL5rZ8nWcVV_F2UDuUKWQ?e=YLw2wL&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDGMxHN5OoeS72PPKeG_msKAZLL5rZ8nWcVV_F2UDuUKWQ?e=YLw2wL&download=1",
    category: "monthly",
    image: "images/poto-200.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 5.48,
    files: "02",
    version: "0.5.2",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FDEVI%20%2D%20My%20Feeling%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=pUd0bG&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VvclJzNEhVUEpwSmpSaHFNWEJWclBBQnhYbTBBWmY1LUFhd0RZN0lwZnF2cWc%5FZT1wVWQwYkc&ga=1",
  },

  {
    id: 10000000000069,
    title: "Where Are You Now (The FifthGuys, DiFi, CASSIE Cover)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAPR1rVSO2_SbTZEKKfVStPAYW_9uN4NfEtTsy167b7ufU?e=mCGjz3&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAPR1rVSO2_SbTZEKKfVStPAYW_9uN4NfEtTsy167b7ufU?e=mCGjz3&download=1",
    category: "monthly",
    image: "images/poto-170.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.79,
    files: "02",
    version: "0.5.2",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FVersion%20Remake%2FWhere%20Are%20You%20Now%20%28The%20FifthGuys%2C%20DiFi%2C%20CASSIE%20Cover%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=mFVpFy&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VpUHFvTDZJUWl0QXFPRi1WNXpxUUNZQjEycW9vTmlHcGJtRXluSGNWLUlYM0E%5FZT1tRlZwRnk&ga=1",
  },

  {
    id: 10000000000070,
    title: "DERNIERE DANCE FUNK",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQC_yLRdM5fOTqz1gP7Har5cAZEFl4Wrz_rCDw8rRLTI1Mg?e=VsqFE9&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQC_yLRdM5fOTqz1gP7Har5cAZEFl4Wrz_rCDw8rRLTI1Mg?e=VsqFE9&download=1",
    category: "monthly",
    image: "images/poto-199.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 2.52,
    files: "02",
    version: "0.5.2",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FDERNIERE%20DANCE%20FUNK%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=74YDm1&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VnRFBJalJXdDdKUGtEeEV2aGxoMnVvQnpNRkx5UTgyc1N1WnVsdmFfd0JrSmc%5FZT03NFlEbTE&ga=1",
  },

  {
    id: 10000000000071,
    title: "Matushka Ultrafunk",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCo4EbfMpX0Q5XlQKI3E6BPAUidQxesrtXv2ACV6sCMkrI?e=0MnobI&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCo4EbfMpX0Q5XlQKI3E6BPAUidQxesrtXv2ACV6sCMkrI?e=0MnobI&download=1",
    category: "monthly",
    image: "images/poto-198.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.86,
    files: "02",
    version: "0.5.2",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FMatushka%20Ultrafunk%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=wA895Y&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VncndWN0xSOFFkUGpkVU9EMGhTS3hJQm1KUjFlOVVjbDFUSGVUTExDR0tUQVE%5FZT13QTg5NVk&ga=1",
  },

  {
    id: 10000000000072,
    title: "Martin Garrix - Animals",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDn16ltPX-eRpl8FysO039sAcAyofsCUaWGvzZaOgqsJyw?e=lmvhqf&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDn16ltPX-eRpl8FysO039sAcAyofsCUaWGvzZaOgqsJyw?e=lmvhqf&download=1",
    category: "monthly",
    image: "images/poto-197.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.51,
    files: "02",
    version: "0.5.2",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FMartin%20Garrix%20%2D%20Animals%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%200%2E5%2E2%20BETA%20VERSION%20RELEASED%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=7WjJu1&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VtelhYS3ZrOEFwS2hQTXZUVDJnS1NVQmhJNVRUanU3NEtWZWU2eVBZblJqMFE%5FZT03V2pKdTE&ga=1",
  },

  {
    id: 10000000000073,
    title: "BRAVO FUNK",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQANkyQUfTS4TKTT4lN4mLn5AeppE8xCeHgjAHaXV4bTN7A?e=GoxiRR&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQANkyQUfTS4TKTT4lN4mLn5AeppE8xCeHgjAHaXV4bTN7A?e=GoxiRR&download=1",
    category: "monthly",
    image: "images/poto-196.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.03,
    files: "02",
    version: "0.5.1",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FBRAVO%20FUNK%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=aOe47x&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VnNjBVcnJEUy1WSnAzV19mb2Y4Mm1VQkdTdkpjUTZLYkZvZTBkN1R6SFRjd2c%5FZT1hT2U0N3g&ga=1",
  },

  {
    id: 10000000000074,
    title: "Caster - Madness Calls (feat. Diandra Faye)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAV6AEAAAAAAcQ5RzcBOIrPVyWRP84iV18?e=pT2FT1&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAV6AEAAAAAAcQ5RzcBOIrPVyWRP84iV18?e=pT2FT1&download=1",
    category: "monthly",
    image: "images/poto-59.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 7.65,
    files: "02",
    version: "0.5.1",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FCaster%20%2D%20Madness%20Calls%20%28feat%2E%20Diandra%20Faye%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=NDPQup&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0V1N1NTVGZXUXhrZ2dCWGpBUUFBQUFBQjM0cGRLWXAwWTlCRjBEeDE4aEJtRVE%5FZT1ORFBRdXA&ga=1",
  },

  {
    id: 10000000000075,
    title: "Archangel",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBTe_yDT7OIRreYufFCiPxOATmQiCd6MNT0zmQSQmRMTvY?e=ODnat9&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBTe_yDT7OIRreYufFCiPxOATmQiCd6MNT0zmQSQmRMTvY?e=ODnat9&download=1",
    category: "monthly",
    image: "images/poto-194.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.68,
    files: "02",
    version: "0.5.2",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FArchangel%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=aElv1b&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VxTjdmTHJ5cVF0QnFVWVRxSXgxNGhnQkxyOHlPbUdEbTJ3TndrX19VTFIyeEE%5FZT1hRWx2MWI&ga=1",
  },

  {
    id: 10000000000076,
    title: "2025 NEW YEAR FESTIVAL CELEBRATION DJ PARTY",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAAlVuFGElES5mwzC2apWZ7AZsdwzGUSgwkF437cqhErY4?e=d6c9GN&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAAlVuFGElES5mwzC2apWZ7AZsdwzGUSgwkF437cqhErY4?e=d6c9GN&download=1",
    category: "celebration",
    image: "images/poto-195.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 207,
    files: "02",
    version: "0.5.1",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FSpecial%20Audios%2F2025%20NEW%20YEAR%20FESTIVAL%20CELEBRATION%20DJ%20PARTY&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=eDtJyS&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0V1bDF6emJORk8xTXFRbFUxRDFVNHdJQjZ6R1FmM3g5SlMxM0hmMzY5d1d4UFE%5FZT1lRHRKeVM&ga=1",
  },

  {
    id: 10000000000078,
    title: "ADVPT - Control Theory",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAQ2gAaUPYlR6bIdCThMEmpAb_aIeN-VHedfLdugjbNb9w?e=DZK8bU&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAQ2gAaUPYlR6bIdCThMEmpAb_aIeN-VHedfLdugjbNb9w?e=DZK8bU&download=1",
    category: "monthly",
    image: "images/poto-193.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 5.21,
    files: "02",
    version: "0.5.1",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FADVPT%20%2D%20Control%20Theory%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=Nxwo1j&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VuLUdzaFl2MzBoTmhzS1g0T1UwSVFFQmJlbERfR05kQzdzN2JHaERVMnJuV1E%5FZT1OeHdvMWo&ga=1",
  },

  {
    id: 10000000000079,
    title: "Eternxlkz - GURU Sped Up",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAQDiV-WgsSQrZg8ZJ8ERkTAeHNveiIJA-P5ozOhQKRoa0?e=BCvOLm&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAQDiV-WgsSQrZg8ZJ8ERkTAeHNveiIJA-P5ozOhQKRoa0?e=BCvOLm&download=1",
    category: "monthly",
    image: "images/poto-192.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.94,
    files: "02",
    version: "0.5.1",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FEternxlkz%20%2D%20GURU%20Sped%20Up%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=U1yN4T&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VnbW1rUXZCNi1ORXN2bmZWZzlmeTBNQkItN2hKVFo1a1p5cjRLdnNvM2s2X3c%5FZT1VMXlONFQ&ga=1",
  },

  {
    id: 10000000000080,
    title: "PSY-TRANCE ◉ Billie Eilish, Khalid - lovely (Meis & Outcast Remix)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDMWVpmdGK1S7TRaGIYj6_DARaDAbF9hFSnYzYn9wrYB44?e=d2bcVY&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDMWVpmdGK1S7TRaGIYj6_DARaDAbF9hFSnYzYn9wrYB44?e=d2bcVY&download=1",
    category: "monthly",
    image: "images/poto-191.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 9.07,
    files: "02",
    version: "0.5.1",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FPSY%2DTRANCE%20%E2%97%89%20Billie%20Eilish%2C%20Khalid%20%2D%20lovely%20%28Meis%20%26%20Outcast%20Remix%29%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=cOrZsA&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VxVGpMQ3VYbzU1Q2pTaHUzMHk1NDVrQkd2VzE4VVdhV0l1MUdDU1ZXS1ZNa2c%5FZT1jT3Jac0E&ga=1",
  },

  {
    id: 10000000000081,
    title: "Cassö x RAYE x D-Block Europe - Prada",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCuYpKT9T7kRa-6SPovIrNTAabHSGJF7lcAPZRMACK70J0?e=TuD6tC&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCuYpKT9T7kRa-6SPovIrNTAabHSGJF7lcAPZRMACK70J0?e=TuD6tC&download=1",
    category: "monthly",
    image: "images/poto-116.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 5.04,
    files: "02",
    version: "0.5.1",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FCasso%CC%88%20x%20RAYE%20x%20D%2DBlock%20Europe%20%2D%20Prada%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=uk9qXY&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0V1N1NTVGZXUXhrZ2dCVzFBUUFBQUFBQjdDakxmYVlZZk5IQ3dsQnk5cU1HQ2c%5FZT11azlxWFk&ga=1",
  },

  {
    id: 10000000000082,
    title: "Billie Eilish, Khalid - Lovely (Ikerfoxx Remix)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBIHqUfX37pQrYEkYNqwrsPAQfRUllPkIo2tZYnhC5VbEk?e=hogX6W&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBIHqUfX37pQrYEkYNqwrsPAQfRUllPkIo2tZYnhC5VbEk?e=hogX6W&download=1",
    category: "monthly",
    image: "images/poto-190.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 7.72,
    files: "02",
    version: "0.5.1",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FBillie%20Eilish%2C%20Khalid%20%2D%20Lovely%20%28Ikerfoxx%20Remix%29%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=3wCi0a&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VpdEYxc1RYQXl0S2dNRlZsdVN4VkNrQlQtZUlOS2lTQWN1bW5HNmNfNUFTbnc%5FZT0zd0NpMGE&ga=1",
  },

  {
    id: 10000000000083,
    title: "Billie Eilish, Khalid - Lovely",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQB89giONmVjTJIqSFy0-F62AWHi_ojyEBskXiw1I8koQSg?e=GmaRyt&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQB89giONmVjTJIqSFy0-F62AWHi_ojyEBskXiw1I8koQSg?e=GmaRyt&download=1",
    category: "monthly",
    image: "images/poto-188.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 7.50,
    files: "02",
    version: "0.5.1",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FSpecial%20Audios%2F8D%20ANIIMS%20RELEASE%2FBillie%20Eilish%2C%20Khalid%20%2D%20Lovely%20%288D%20ANIIMS%20%26%20ANIIMS%20STUDIO%20Remix%29&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=q8iH2d&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VuaV84RkZESS1sTnNLSjlORzN5RDRFQlo0TExjWnVzZHFpNnBwcXZpZFBuYnc%5FZT1xOGlIMmQ&ga=1",
  },

  {
    id: 10000000000084,
    title: "Beachcrimes - Oh Na Na feat. Tia Tia",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQD_mtiG1dRrQ4LMr9tbdc6xAV0r-A-qAukkA0eYImHDlTg?e=iziGzj&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQD_mtiG1dRrQ4LMr9tbdc6xAV0r-A-qAukkA0eYImHDlTg?e=iziGzj&download=1",
    category: "monthly",
    image: "images/poto-189.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.74,
    files: "02",
    version: "0.5.1",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FBeachcrimes%20%2D%20Oh%20Na%20Na%20feat%2E%20Tia%20Tia%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=Nr2iwT&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VtN0lwcHQxYzcxQXNQN09nSGhfTF80QmltSktjLXZKNFVXczNfUWlia2x4QUE%5FZT1OcjJpd1Q&ga=1",
  },

  {
    id: 10000000000085,
    title: "Beachcrimes - Let's Play House ft. Tia Tia",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDERRbph3gZQqMNrRL20kPsAXJ2u53vE-8tmY1c2LLOLWA?e=SPZIyl&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDERRbph3gZQqMNrRL20kPsAXJ2u53vE-8tmY1c2LLOLWA?e=SPZIyl&download=1",
    category: "monthly",
    image: "images/poto-187.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.39,
    files: "02",
    version: "0.5.1",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FBeachcrimes%20%2D%20Let%27s%20Play%20House%20ft%2E%20Tia%20Tia%20%5B8D%20ANIIMS%20%26%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=F2UHdN&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VxRGxoeER0alJWTnF0NF9aUUt4MjBFQjE4Q2EtWkFWeUZzdTlpWHFCb3dTbkE%5FZT1GMlVIZE4&ga=1",
  },

  {
    id: 10000000000086,
    title: "Castle In The Snow (Twin, Polly Belycee Cover)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDl2i2AiEtuQ5_U01KB6KsTAboA9bDXamSoCX8OKRA5rMY?e=G4vRbq&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDl2i2AiEtuQ5_U01KB6KsTAboA9bDXamSoCX8OKRA5rMY?e=G4vRbq&download=1",
    category: "monthly",
    image: "images/poto-57.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.83,
    files: "02",
    version: "0.5.1",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FCastle%20In%20The%20Snow%20%28Twin%2C%20Polly%20Belycee%20Cover%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=tROVcL&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0V1N1NTVGZXUXhrZ2dCVXdBZ0FBQUFBQnRETjdMcGVTUFZzTS1CQUYtMU9NZnc%5FZT10Uk9WY0w&ga=1",
  },

  {
    id: 10000000000087,
    title: "THIRST - AIWA (8D ANIIMS x ANIIMS STUDIO REMIX)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBHAyI7o7FKTLflfTYbf_j6ARNH2tgK9r5x0tqSNhjyRpE?e=TwYsup&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBHAyI7o7FKTLflfTYbf_j6ARNH2tgK9r5x0tqSNhjyRpE?e=TwYsup&download=1",
    category: "monthly",
    image: "images/poto-186.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 2.83,
    files: "02",
    version: "0.5.1",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FSpecial%20Audios%2F8D%20ANIIMS%20RELEASE%2FTHIRST%20%2D%20AIWA%20%2D%20%5B8D%20ANIIMS%20x%20ANIIMS%20STUDIO%20REMIX%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=SqhnON&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VwMWlTSm8yS0JkRnRUWXpIclVQc1JzQm1vSkNjUXEwY3JDTG00cUlGTDhxYXc%5FZT1TcWhuT04&ga=1",
  },

  {
    id: 10000000000088,
    title: "Rockabye (GonSu Cover)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDHJeeeFffdSp0Z181oSCt1AbLTz5AQKViNV4IcvasRk1c?e=zkVeBb&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDHJeeeFffdSp0Z181oSCt1AbLTz5AQKViNV4IcvasRk1c?e=zkVeBb&download=1",
    category: "monthly",
    image: "images/poto-185.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.59,
    files: "02",
    version: "0.5.1",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FRockabye%20%28GonSu%20Cover%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=cHMpMB&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VoNEdiUVZhcWp0RWt4VUQwYklyc0F3QjM0RHNqLVI3bS1vMTJxRjE0a0l5RUE%5FZT1jSE1wTUI&ga=1",
  },

  {
    id: 10000000000089,
    title: "Look Back At It (G-POL, Junior Charles Cover)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAWMlfNsf26SK3Mre3EMWo_Aa7scbImumPlJyLqMLdZ_W0?e=8I0tNe&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAWMlfNsf26SK3Mre3EMWo_Aa7scbImumPlJyLqMLdZ_W0?e=8I0tNe&download=1",
    category: "monthly",
    image: "images/poto-183.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 5.7,
    files: "02",
    version: "0.5.1",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FLook%20Back%20At%20It%20%28G%2DPOL%2C%20Junior%20Charles%20Cover%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=Q9ORDb&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0V2RXR4RHdDSUV0QWdzekJBdUNTQk9VQmpuMmdRY0tlN3pyTjh6SlRXb0ZBOVE%5FZT1ROU9SRGI&ga=1",
  },

  {
    id: 10000000000090,
    title: "2024 HAUNTED HIT 10",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAey7sNV_pMQpC5nzho3ZwHAZ886iM--bc_zwNgNATcmPE?e=JTVYZU&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAey7sNV_pMQpC5nzho3ZwHAZ886iM--bc_zwNgNATcmPE?e=JTVYZU&download=1",
    category: "celebration",
    image: "images/poto-184.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 41.8,
    files: "02",
    version: "0.5.1",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FSpecial%20Audios%2F2024%20HAUNTED%20HITS%2010%20%5B8D%20ANIIMS%20x%20ANIIMS%20STUDIO%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=FkMV2g&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VpQUs1WDJBVGFOTWl5TlAwanNCdDZJQkJ3TFNDMlVGbTV0UzVDTmtvdWEzMEE%5FZT1Ga01WMmc&ga=1",
  },

  {
    id: 10000000000091,
    title: "Eternxlkz - BRODYAGA FUNK",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCsFl0GdzCtTKPZJoVHkQPkATG90XMc-rHMwuX7QbAOfGg?e=ViSIUo&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCsFl0GdzCtTKPZJoVHkQPkATG90XMc-rHMwuX7QbAOfGg?e=ViSIUo&download=1",
    category: "monthly",
    image: "images/poto-182.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.34,
    files: "02",
    version: "0.5.1",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FEternxlkz%20%2D%20BRODYAGA%20FUNK%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=mpDRUE&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VxajNhNXNTNk9KQmdHRkVxNXFMYkJvQjJPNjF4OE8xNENGV2QxUHgwQ3RyMUE%5FZT1tcERSVUU&ga=1",
  },

  {
    id: 10000000000092,
    title: "Rameses B _ Veela - Never Knew Me",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAZpiDO4s1wQ7MEw9Y2RiLLAXdXZFeqPNkV5BWr_V_u8q0?e=LQLwf5&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAZpiDO4s1wQ7MEw9Y2RiLLAXdXZFeqPNkV5BWr_V_u8q0?e=LQLwf5&download=1",
    category: "monthly",
    image: "images/poto-181.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 5.37,
    files: "02",
    version: "0.5.1",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FRameses%20B%20%5F%20Veela%20%2D%20Never%20Knew%20Me%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=WsOsVV&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0V2Nm9PQXZUMzBwQmstTEpxNlpSa01jQm0yejFyaHFzQWs5aUZ3N00taGh1Ymc%5FZT1Xc09zVlY&ga=1",
  },

  {
    id: 10000000000093,
    title: "Coopex, R3YAN _ Medusa - The Way",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCsZ6TqvZNvQaCr_c3j4qhlAbHsMUHv4h2tLITpmbiEtzc?e=UAf2le&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQCsZ6TqvZNvQaCr_c3j4qhlAbHsMUHv4h2tLITpmbiEtzc?e=UAf2le&download=1",
    category: "monthly",
    image: "images/poto-180.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 5.37,
    files: "02",
    version: "0.5.1",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FCoopex%2C%20R3YAN%20%5F%20Medusa%20%2D%20The%20Way%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=XGPOSE&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VyTnlTYVhOS2xCRW54NnJQeXdSQzVBQnNmTkxzYUYybDZKcVB6aEZvWUZ4Mmc%5FZT1YR1BPU0U&ga=1",
  },

  {
    id: 10000000000094,
    title: "F.O.O.L & THIRST - Motor",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAvi0duSrMVR7mBS_SUnrFIAWO0h26C1m1BnmA4-DCR1LA?e=SMVP6J&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAvi0duSrMVR7mBS_SUnrFIAWO0h26C1m1BnmA4-DCR1LA?e=SMVP6J&download=1",
    category: "monthly",
    image: "images/poto-49.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 5.38,
    files: "02",
    version: "0.5.1",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FF%2EO%2EO%2EL%20%26%20THIRST%20%2D%20Motor%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=Oar7ZQ&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0V1N1NTVGZXUXhrZ2dCVXlBZ0FBQUFBQnRjdHZKX2NhX1VmdXRMU1Z2T2VFU0E%5FZT1PYXI3WlE&ga=1",
  },

  {
    id: 10000000000095,
    title: "Eternxlkz - DRESS",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBf8is9tKs9QIgA_cjfm6wCAc2hnfmqnbQsViuVoxzzI4o?e=5COf9L&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBf8is9tKs9QIgA_cjfm6wCAc2hnfmqnbQsViuVoxzzI4o?e=5COf9L&download=1",
    category: "monthly",
    image: "images/poto-178.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 2.89,
    files: "02",
    version: "0.5.1",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FEternxlkz%20%2D%20DRESS%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=xUIVdW&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VteGRscndFOXZCQXNPVFYySjlIdFY4QmJFTGlBbDVIMjZ1WEhoWDlqMlNhR3c%5FZT14VUlWZFc&ga=1",
  },

  {
    id: 10000000000096,
    title: "8D ANIIMS Second Year Celebration Party",
    audioURL: "https://1drv.ms/u/c/d80e9ba2f538760b/IQALdjj1opsOIIDYzAYAAAAAAWkq0UUnDVxdIqtx-oHoBMU?e=BuwHOx&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/d80e9ba2f538760b/IQALdjj1opsOIIDYzAYAAAAAAWkq0UUnDVxdIqtx-oHoBMU?e=BuwHOx&download=1",
    category: "celebration",
    image: "images/poto-179.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 165,
    files: "02",
    version: "0.4.1",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2Fd80e9ba2f538760b%2FDocuments%2FSpecial%20Audios%2F8D%20ANIIMS%20Second%20Year%20Celebration%20Party&listurl=%2Fpersonal%2Fd80e9ba2f538760b%2FDocuments&ithint=folder&e=IQBqrb&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBZ3QyT1BXaW13N1lqUlBlU2VPVWV4b2Q4NU5TP2U9SVFCcXJi&ga=1",
  },

  {
    id: 10000000000097,
    title: "Rameses B - Like Rain",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDxfqFeBY4ZTIg1d-cqvI5yAbj5zEo57Fci2So_5q0Ojl0?e=aBN1G0&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDxfqFeBY4ZTIg1d-cqvI5yAbj5zEo57Fci2So_5q0Ojl0?e=aBN1G0&download=1",
    category: "monthly",
    image: "images/poto-177.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 5.40,
    files: "02",
    version: "0.5.1",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FRameses%20B%20%2D%20Like%20Rain%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=1ad7Eq&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0VuTVIwWHB3dFlCSnVXZVpnUUhOWkd3QkRCN05kUnAwalpPbWhxVEFGdEZPb2c%5FZT0xYWQ3RXE&ga=1",
  },

  {
    id: 10000000000098,
    title: "Dr. Dre - The Next Episode (VOLB3X Remix)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVvwIAAAAAAbxZrZGJJYvMOH28lg4do3M?e=UIJ5Zq&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVvwIAAAAAAbxZrZGJJYvMOH28lg4do3M?e=UIJ5Zq&download=1",
    category: "monthly",
    image: "images/poto-176.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 5.91,
    files: "02",
    version: "0.4",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FDr%2E%20Dre%20%2D%20The%20Next%20Episode%20%28VOLB3X%20Remix%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=1Ccygm&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0V1N1NTVGZXUXhrZ2dCVzRBZ0FBQUFBQnpVazZpZWo2UkllUW9QdXhsYkVVVmc%5FZT0xQ2N5Z20&ga=1",
  },

  {
    id: 10000000000099,
    title: "Far East Movement - Like A G6 (Scott Rill Remix)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVvgIAAAAAAVtYhVlbHFvQpBu5C_ZduOc?e=RbjOE4&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVvgIAAAAAAVtYhVlbHFvQpBu5C_ZduOc?e=RbjOE4&download=1",
    category: "monthly",
    image: "images/poto-175.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4,
    files: "02",
    version: "0.4",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FFar%20East%20Movement%20%2D%20Like%20A%20G6%20%28Scott%20Rill%20Remix%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=8rr1H3&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0V1N1NTVGZXUXhrZ2dCVzdBZ0FBQUFBQnpMRXBnb2NGVHJENldhc1gtTVZNcHc%5FZT04cnIxSDM&ga=1",
  },

  {
    id: 10000000000100,
    title: "Dr. Dre - Still D.R.E. ft. Snoop Dogg (Bruno Be & Lazy Bear Remix)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVvQIAAAAAASENkyjWuHilgRgaRzwf4VE?e=ZVfwAZ&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVvQIAAAAAASENkyjWuHilgRgaRzwf4VE?e=ZVfwAZ&download=1",
    category: "monthly",
    image: "images/poto-174.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 6.12,
    files: "02",
    version: "0.4",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FDr%2E%20Dre%20%2D%20Still%20D%2ER%2EE%2E%20ft%2E%20Snoop%20Dogg%20%28Bruno%20Be%20%26%20Lazy%20Bear%20Remix%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=b8xIZu&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0V1N1NTVGZXUXhrZ2dCVzJBZ0FBQUFBQjNZcEI3UDh0RGNPVTQwZFZoUGFfcHc%5FZT1iOHhJWnU&ga=1",
  },

  {
    id: 10000000000101,
    title: "Yusuf Alev - Yoros",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVqAIAAAAAAa5nwjgYAnI1eocYSLv_Px8?e=MXBEuI&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVqAIAAAAAAa5nwjgYAnI1eocYSLv_Px8?e=MXBEuI&download=1",
    category: "monthly",
    image: "images/poto-173.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.56,
    files: "02",
    version: "0.4",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FYusuf%20Alev%20%2D%20Yoros%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=McT1hI&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0V1N1NTVGZXUXhrZ2dCV2JBZ0FBQUFBQnk4LXJFRTlsYW5CZG14eWhldlRwU3c%5FZT1NY1QxaEk&ga=1",
  },

  {
    id: 10000000000102,
    title: "Bellyache (Dream Chaos, Veronica Bravo  Cover)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBaztQY8MCLQbZ4p1DvxjX1AUE_avOZ5rOCPy2louYe8TY?e=Gqihu2&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBaztQY8MCLQbZ4p1DvxjX1AUE_avOZ5rOCPy2louYe8TY?e=Gqihu2&download=1",
    category: "monthly",
    image: "images/poto-53.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.61,
    files: "02",
    version: "0.4.1",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FBellyache%20%28Dream%20Chaos%2C%20Veronica%20Bravo%20%20Cover%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=eL2mtD&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0V1N1NTVGZXUXhrZ2dCWFpBUUFBQUFBQnIzN0J5NTYzSUJLcEtlQ0hVRkpnU1E%5FZT1lTDJtdEQ&ga=1",
  },

  {
    id: 10000000000103,
    title: "Y-RED - Voices",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVpwIAAAAAAS4_g-UK2OWxBVEBja4TcJY?e=qj6Kn2&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVpwIAAAAAAS4_g-UK2OWxBVEBja4TcJY?e=qj6Kn2&download=1",
    category: "monthly",
    image: "images/poto-172.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 6.61,
    files: "02",
    version: "0.4",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FY%2DRED%20%2D%20Voices%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=llTvd7&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0V1N1NTVGZXUXhrZ2dCV1pBZ0FBQUFBQk5STXZ1d1hjLVBTZVJfVV9nN0RXWkE%5FZT1sbFR2ZDc&ga=1",
  },

  {
    id: 10000000000104,
    title: "Whoopty (The FifthGuys & PACANI & Flyn Stoned Cover)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVpQIAAAAAAeHlOfk8aZD8BP55FJeHOpM?e=QAWW6O&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVpQIAAAAAAeHlOfk8aZD8BP55FJeHOpM?e=QAWW6O&download=1",
    category: "monthly",
    image: "images/poto-171.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.30,
    files: "02",
    version: "0.4",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FWhoopty%20%28The%20FifthGuys%20%26%20PACANI%20%26%20Flyn%20Stoned%20Cover%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=XqrnFn&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0V1N1NTVGZXUXhrZ2dCV1dBZ0FBQUFBQjQyQ2xxQ0FCdWV2Wk9CWDBKSG8wOEE%5FZT1YcXJuRm4&ga=1",
  },

  {
    id: 10000000000105,
    title: "Tim Schou - Where You Are",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVogIAAAAAAcH1mV-tDmohtbzddRceg9M?e=49wgz8&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVogIAAAAAAcH1mV-tDmohtbzddRceg9M?e=49wgz8&download=1",
    category: "monthly",
    image: "images/poto-169.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.51,
    files: "02",
    version: "0.4.1",
    downloadURL: "https://1drv.ms/f/c/151943d63749d2ee/IgDu0kk31kMZIIAVkwIAAAAAAVrHnAVG78IzuJHWIsj9QXU?e=bPuyyk",
  },

  {
    id: 10000000000106,
    title: "All The Way Up (Edgar Willow, Peter Piffen Cover)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBZKKkmOJ3gS4oaxWgfZTduAT27EyPjLdDg1yFNAj0LPsg?e=CoUbcl&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQBZKKkmOJ3gS4oaxWgfZTduAT27EyPjLdDg1yFNAj0LPsg?e=CoUbcl&download=1",
    category: "monthly",
    image: "images/poto-110.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.81,
    files: "02",
    version: "0.4.1",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FAll%20The%20Way%20Up%20%28Edgar%20Willow%2C%20Peter%20Piffen%20Cover%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=UsbJIO&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0V1N1NTVGZXUXhrZ2dCVXVBZ0FBQUFBQkxlLUU1d2hrMThHRWp0T3g1M0xtZGc%5FZT1Vc2JKSU8&ga=1",
  },

  {
    id: 10000000000107,
    title: "Thunder (Goodscandal  Cover)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVoAIAAAAAAW_VFZMqPtHAy5ufRcBScHY?e=oNBGoL&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVoAIAAAAAAW_VFZMqPtHAy5ufRcBScHY?e=oNBGoL&download=1",
    category: "monthly",
    image: "images/poto-168.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.34,
    files: "02",
    version: "0.4",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FThunder%20%28Goodscandal%20%20Cover%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=oGf11l&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0V1N1NTVGZXUXhrZ2dCV1NBZ0FBQUFBQkxnWGhpRVdwY0loYnA3cnhsa01rQmc%5FZT1vR2YxMWw&ga=1",
  },

  {
    id: 10000000000108,
    title: "S E N S E - Moved On - Kristen Stewart",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVngIAAAAAAR5rnBZ2RsaIiYYnAq-TcEw?e=nxQ6di&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVngIAAAAAAR5rnBZ2RsaIiYYnAq-TcEw?e=nxQ6di&download=11",
    category: "monthly",
    image: "images/poto-167.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.36,
    files: "02",
    version: "0.4",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FS%20E%20N%20S%20E%20%2D%20Moved%20On%20%2D%20Kristen%20Stewart%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=5XPe7o&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0V1N1NTVGZXUXhrZ2dCV1FBZ0FBQUFBQjVfZ2tyNk9wQjlwd2lDV2F4ZWRlMVE%5FZT01WFBlN28&ga=1",
  },

  {
    id: 10000000000109,
    title: "Rockstar (remix)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVnAIAAAAAATQymD7fxVGa2wRwFaLWbws?e=Pk4tKf&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVnAIAAAAAATQymD7fxVGa2wRwFaLWbws?e=Pk4tKf&download=1",
    category: "monthly",
    image: "images/poto-166.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.87,
    files: "02",
    version: "0.4",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FRockstar%20%28remix%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=W1cNI8&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0V1N1NTVGZXUXhrZ2dCV1BBZ0FBQUFBQmJLQ0JrSmpZTEZwMWtFMVZoV0otWmc%5FZT1XMWNOSTg&ga=1",
  },

  {
    id: 10000000000110,
    title: "Robinson & Jason Derulo - Ayo Girl (Fayahh Beat) ft. Rema",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVmAIAAAAAAcQC9iBHsMRSZyHZ9jQAD1M?e=SZ63a5&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVmAIAAAAAAcQC9iBHsMRSZyHZ9jQAD1M?e=SZ63a5&download=1",
    category: "monthly",
    image: "images/poto-165.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.10,
    files: "02",
    version: "0.4",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FRobinson%20%26%20Jason%20Derulo%20%2D%20Ayo%20Girl%20%28Fayahh%20Beat%29%20ft%2E%20Rema%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=F3X6gS&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0V1N1NTVGZXUXhrZ2dCV01BZ0FBQUFBQkJtbnB1NWRIWGM0SjdESEF5NGV3ZEE%5FZT1GM1g2Z1M&ga=1",
  },

  {
    id: 10000000000111,
    title: "Ridin‘ (EQRIC, PHARAØH, Peter Piffen Cover)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVlQIAAAAAAfyd-cmfkxt8iEKWDOpoS2Q?e=GtB08l&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVlQIAAAAAAfyd-cmfkxt8iEKWDOpoS2Q?e=GtB08l&download=1",
    category: "monthly",
    image: "images/poto-164.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.65,
    files: "02",
    version: "0.4",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FRidin%E2%80%98%20%28EQRIC%2C%20PHARA%C3%98H%2C%20Peter%20Piffen%20Cover%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=i4l5aO&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0V1N1NTVGZXUXhrZ2dCV0tBZ0FBQUFBQnJud2hCbUpZcUxIUjlLU21uOThSSGc%5FZT1pNGw1YU8&ga=1",
  },

  {
    id: 10000000000112,
    title: "DIOR - Положение Polozhenie (T3NZU Remix)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVuQIAAAAAAdNGqoaArtkwUtYABjl0Yrw?e=BecMgB&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVuQIAAAAAAdNGqoaArtkwUtYABjl0Yrw?e=BecMgB&download=1",
    category: "monthly",
    image: "images/poto-163.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.72,
    files: "02",
    version: "0.4",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FDIOR%20%2D%20%D0%9F%D0%BE%D0%BB%D0%BE%D0%B6%D0%B5%D0%BD%D0%B8%D0%B5%20Polozhenie%20%28T3NZU%20Remix%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=QHX8kw&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0V1N1NTVGZXUXhrZ2dCVzBBZ0FBQUFBQmZMZHkzc2hGVEwyR0owS3JqeWhVakE%5FZT1RSFg4a3c&ga=1",
  },

  {
    id: 10000000000113,
    title: "Alexandra Stan - Mr. Saxobeat (AIZZO Remix)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVjQIAAAAAAWbMH9T3fX6urIuNTqKcAsQ?e=hP5Ulz&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVjQIAAAAAAWbMH9T3fX6urIuNTqKcAsQ?e=hP5Ulz&download=1",
    category: "monthly",
    image: "images/poto-162.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.48,
    files: "02",
    version: "0.4",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FAlexandra%20Stan%20%2D%20Mr%2E%20Saxobeat%20%28AIZZO%20Remix%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=j4r7cy&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0V1N1NTVGZXUXhrZ2dCV0lBZ0FBQUFBQjN1Y1duNmtEU2hRclR3WnZGY2JmcEE%5FZT1qNHI3Y3k&ga=1",
  },

  {
    id: 10000000000114,
    title: "R3HAB x A Touch Of Class - All Around The World (La La La)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVhgIAAAAAAZ74bk3n2UBRSshLAuaFA6g?e=NPcP9K&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVhgIAAAAAAZ74bk3n2UBRSshLAuaFA6g?e=NPcP9K&download=1",
    category: "monthly",
    image: "images/poto-161.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.68,
    files: "02",
    version: "0.4",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FR3HAB%20x%20A%20Touch%20Of%20Class%20%2D%20All%20Around%20The%20World%20%28La%20La%20La%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=MNqDnx&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0V1N1NTVGZXUXhrZ2dCVi1BZ0FBQUFBQll3b1FDR2NTR2dtWWl4SThyZXhsYnc%5FZT1NTnFEbng&ga=1",
  },

  {
    id: 10000000000115,
    title: "Pitch Bend - Boombaya (PhaZed Remix)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVhwIAAAAAAafhLHrLNqe04TwcGOlOLe4?e=qd2qki&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVhwIAAAAAAafhLHrLNqe04TwcGOlOLe4?e=qd2qki&download=1",
    category: "monthly",
    image: "images/poto-160.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 10.6,
    files: "02",
    version: "0.4",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FPitch%20Bend%20%2D%20Boombaya%20%28PhaZed%20Remix%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=lzd0Kr&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0V1N1NTVGZXUXhrZ2dCVjhBZ0FBQUFBQnk1OXZaYkExSm44T1hTbEh2Zm0zdEE%5FZT1semQwS3I&ga=1",
  },

  {
    id: 10000000000116,
    title: "Pitbull, Jennifer Lopez - Sexy Body",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVhQIAAAAAAWoGD_PL0aEs9TVRaGqtbFI?e=I5fIMy&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVhQIAAAAAAWoGD_PL0aEs9TVRaGqtbFI?e=I5fIMy&download=1",
    category: "monthly",
    image: "images/poto-159.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 5.45,
    files: "02",
    version: "0.4",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FPitbull%2C%20Jennifer%20Lopez%20%2D%20Sexy%20Body%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=rVzW9x&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0V1N1NTVGZXUXhrZ2dCVjVBZ0FBQUFBQkRGNGxmQUFsYS15T3JmamkyQ1h0NUE%5FZT1yVnpXOXg&ga=1",
  },

  {
    id: 10000000000117,
    title: "Pitbull - Rain Over Me ft. Marc Anthony (Mäuri BOOTLEG Remix)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVgwIAAAAAAXDT73JkoHa4qBFqN6OLBIU?e=oZgnD8&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVgwIAAAAAAXDT73JkoHa4qBFqN6OLBIU?e=oZgnD8&download=1",
    category: "monthly",
    image: "images/poto-158.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 6.26,
    files: "02",
    version: "0.4",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FPitbull%20%2D%20Rain%20Over%20Me%20ft%2E%20Marc%20Anthony%20%28M%C3%A4uri%20BOOTLEG%20Remix%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=nFiuFl&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0V1N1NTVGZXUXhrZ2dCVjNBZ0FBQUFBQnowaDdya1BTb0IxSjc4aTVTV1lUMGc%5FZT1uRml1Rmw&ga=1",
  },

  {
    id: 10000000000118,
    title: "Oxlo - Your Love",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVgQIAAAAAAebe6BGfMz21msMiQojk5jk?e=vxdnVH&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVgQIAAAAAAebe6BGfMz21msMiQojk5jk?e=vxdnVH&download=1",
    category: "monthly",
    image: "images/poto-157.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.02,
    files: "02",
    version: "0.4",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FOxlo%20%2D%20Your%20Love%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=P7YaFj&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0V1N1NTVGZXUXhrZ2dCVjJBZ0FBQUFBQmFKYTVSV2JXbUlmY2xVNGVZNkx3WXc%5FZT1QN1lhRmo&ga=1",
  },

  {
    id: 10000000000119,
    title: "OBS - Dirt Road (feat. Mika Setzer)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVfwIAAAAAAUq60Of9U-2BuTeuFiulyvc?e=Q4bMrK&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVfwIAAAAAAUq60Of9U-2BuTeuFiulyvc?e=Q4bMrK&download=1",
    category: "monthly",
    image: "images/poto-156.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.76,
    files: "02",
    version: "0.4",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FOBS%20%2D%20Dirt%20Road%20%28feat%2E%20Mika%20Setzer%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=KqwigN&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvYy8xNTE5NDNkNjM3NDlkMmVlL0V1N1NTVGZXUXhrZ2dCVnpBZ0FBQUFBQnotQXFrOE52b0hhYk5wV2owOXNENVE%5FZT1LcXdpZ04&ga=1",
  },

  {
    id: 10000000000120,
    title: "Numb - Arc North, Aaron Richards, New Beat Order & Cour",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVewIAAAAAAdOvIe8K_YDbBv9ySHnP4IM?e=nLwNVa",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVewIAAAAAAdOvIe8K_YDbBv9ySHnP4IM?e=nLwNVa",
    category: "monthly",
    image: "images/poto-155.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.31,
    files: "02",
    version: "0.4",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FNumb%20%2D%20Arc%20North%2C%20Aaron%20Richards%2C%20New%20Beat%20Order%20%26%20Cour%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=EhkEbI&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZoSEstYlBfZ2d0Z0RrMmxJP2U9RWhrRWJJ&ga=1",
  },

  {
    id: 10000000000121,
    title: "Night Lovell - Dark Light (Beatshoundz & VOLB3X Remix)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVeAIAAAAAAZaVEQGWJgJ1yX5axRA4qAQ?e=uyimIE&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVeAIAAAAAAZaVEQGWJgJ1yX5axRA4qAQ?e=uyimIE&download=1",
    category: "monthly",
    image: "images/poto-154.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 5.38,
    files: "02",
    version: "0.4",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FNight%20Lovell%20%2D%20Dark%20Light%20%28Beatshoundz%20%26%20VOLB3X%20Remix%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=2d7O94&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZoSEJBWUJJYVUzRlVZdWlHP2U9MmQ3Tzk0&ga=1",
  },

  {
    id: 10000000000122,
    title: "New Rules (EQRIC, PHARAØH, Whoopa Cover)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVbwIAAAAAAbql-Zp8TPeetxEQp0Siwag?e=8lMgeE&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVbwIAAAAAAbql-Zp8TPeetxEQp0Siwag?e=8lMgeE&download=1",
    category: "monthly",
    image: "images/poto-153.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.34,
    files: "02",
    version: "0.4",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FNew%20Rules%20%28EQRIC%2C%20PHARA%C3%98H%2C%20Whoopa%20Cover%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=3cQHco&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZoR3dIQTNmQ3ZtUXNXS0pFP2U9M2NRSGNv&ga=1",
  },

  {
    id: 10000000000123,
    title: "Middle Of The Night (Veronica Bravo, Cour, PACANI Cover)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVaQIAAAAAAW0f9UpA0teNKQtKpKOO45A?e=g6E6lZ&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVaQIAAAAAAW0f9UpA0teNKQtKpKOO45A?e=g6E6lZ&download=1",
    category: "monthly",
    image: "images/poto-152.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.32,
    files: "02",
    version: "0.4",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FMiddle%20Of%20The%20Night%20%28Veronica%20Bravo%2C%20Cour%2C%20PACANI%20Cover%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=ivFa7t&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZoR2Q5Q2tfZ0pXa09wSVNLP2U9aXZGYTd0&ga=1",
  },

  {
    id: 10000000000124,
    title: "Marin Hoxha VS Vinsmoker - Night Drift",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVZgIAAAAAAZv8eMlEbOlEMshjMz6p0Ww?e=WHcYnO&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVZgIAAAAAAZv8eMlEbOlEMshjMz6p0Ww?e=WHcYnO&download=1",
    category: "monthly",
    image: "images/poto-151.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.57,
    files: "02",
    version: "0.4",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FMarin%20Hoxha%20VS%20Vinsmoker%20%2D%20Night%20Drift%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=iX0zFv&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZoR1JQZ2h4SXFlUUxndHhMP2U9aVgwekZ2&ga=1",
  },

  {
    id: 10000000000125,
    title: "NECROLX, XZEEZ, N.E.B - Strange",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVbgIAAAAAAYKyurJGpZrk-6UirUdNTSc?e=CE0M41&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVbgIAAAAAAYKyurJGpZrk-6UirUdNTSc?e=CE0M41&download=1",
    category: "monthly",
    image: "images/poto-150.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.05,
    files: "02",
    version: "0.4",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FNECROLX%2C%20XZEEZ%2C%20N%2EE%2EB%20%2D%20Strange%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=xT6SJy&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZoR29rV0ZHUGZpZmNpdEliP2U9eFQ2U0p5&ga=1",
  },

  {
    id: 10000000000126,
    title: "JONY - Love your voice",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVYwIAAAAAAXwZksL0W6zJFhgO4F17PuE?e=UVHpEP&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVYwIAAAAAAXwZksL0W6zJFhgO4F17PuE?e=UVHpEP&download=1",
    category: "monthly",
    image: "images/poto-149.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.05,
    files: "02",
    version: "0.4",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FJONY%20%2D%20Love%20your%20voice%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=y0FrgV&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZoR0Y2RldTbWpVYUNUcno3P2U9eTBGcmdW&ga=1",
  },

  {
    id: 10000000000127,
    title: "Willy William x Vengaboys - Boom Boom Boom Boom",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVLAIAAAAAAaSrOiF9817TSpmEPTxJlAg?e=y6hXGG&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVLAIAAAAAAaSrOiF9817TSpmEPTxJlAg?e=y6hXGG&download=1",
    category: "monthly",
    image: "images/poto-147.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.76,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FWilly%20William%20x%20Vengaboys%20%2D%20Boom%20Boom%20Boom%20Boom%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=QpUclC&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZoQ1dNQjVlMjdnd0plRFBqP2U9UXBVY2xD&ga=1",
  },

  {
    id: 10000000000128,
    title: "VISERLE - Miracle (feat. Aneese)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAV1QEAAAAAAeJWvc0l1ARp1i3lk9A6JsA?e=IehUjn&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAV1QEAAAAAAeJWvc0l1ARp1i3lk9A6JsA?e=IehUjn&download=1",
    category: "monthly",
    image: "images/poto-146.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 5.04,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FVISERLE%20%2D%20Miracle%20%28feat%2E%20Aneese%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=PPkY3n&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZnMHpvV0o2TEZrS1MwZGpXP2U9UFBrWTNu&ga=1",
  },

  {
    id: 10000000000129,
    title: "Vicetone - I'm On Fire (OUT NOW)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAV0wEAAAAAAVlAUafMfdy37lmyrD59BAo?e=Yccula&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAV0wEAAAAAAVlAUafMfdy37lmyrD59BAo?e=Yccula&download=1",
    category: "monthly",
    image: "images/poto-145.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FVicetone%20%2D%20I%27m%20On%20Fire%20%28OUT%20NOW%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=zgp8Kr&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZnMHRGWjdGWWdTcG5OdHFyP2U9emdwOEty&ga=1",
  },

  {
    id: 10000000000130,
    title: "twocolors x Ásdís - Gravity",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVKwIAAAAAATj4_f2_YdkI3xZAJmakLLE?e=N6Pi4O&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVKwIAAAAAATj4_f2_YdkI3xZAJmakLLE?e=N6Pi4O&download=1",
    category: "monthly",
    image: "images/poto-144.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.75,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2Ftwocolors%20x%20%C3%81sd%C3%ADs%20%2D%20Gravity%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=hSRG0x&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZoQ1JCTmpMaUFPcmxjUl9DP2U9aFNSRzB4&ga=1",
  },

  {
    id: 10000000000131,
    title: "Timothy Seals - Chasing Voids",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAV1AEAAAAAAcNf-kJfsdkAMw2CM35hQQA?e=EerQhp&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAV1AEAAAAAAcNf-kJfsdkAMw2CM35hQQA?e=EerQhp&download=1",
    category: "monthly",
    image: "images/poto-142.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 7.21,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FTimothy%20Seals%20%2D%20Chasing%20Voids%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=VOMqJz&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZnMG1ISHBuOE04TDhSaU5nP2U9Vk9NcUp6&ga=1",
  },

  {
    id: 10000000000132,
    title: "Tate McRae - greedy",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVKAIAAAAAAYvWpankj_qzLL4yHJtTTl4?e=c8P2Eb&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVKAIAAAAAAYvWpankj_qzLL4yHJtTTl4?e=c8P2Eb&download=1",
    category: "monthly",
    image: "images/poto-141.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.45,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FTate%20McRae%20%2D%20greedy%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=WvYIpb&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZoQi1faENyR1ZIMml6aXVDP2U9V3ZZSXBi&ga=1",
  },

  {
    id: 10000000000133,
    title: "Stonebank & EMEL - Rescue Me",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAV0QEAAAAAAepkEzpbVn3_jrgThkEwgXM?e=jvPGXj&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAV0QEAAAAAAepkEzpbVn3_jrgThkEwgXM?e=jvPGXj&download=1",
    category: "monthly",
    image: "images/poto-140.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 6.13,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FStonebank%20%26%20EMEL%20%2D%20Rescue%20Me%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=RSkAIN&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZnMGMwZUlNYzBITDJzZGkwP2U9UlNrQUlO&ga=1",
  },

  {
    id: 10000000000134,
    title: "Peaches (New Beat Order, Shy Dabaldy Cover)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVGwIAAAAAAS-tOFM5vUVkmozKrDSN8yI?e=uqPfgA&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVGwIAAAAAAS-tOFM5vUVkmozKrDSN8yI?e=uqPfgA&download=1",
    category: "monthly",
    image: "images/poto-138.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.54,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FPeaches%20%28New%20Beat%20Order%2C%20Shy%20Dabaldy%20Cover%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=cRjyGM&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZoQlh0dDVDWEVfam5PMk55P2U9Y1JqeUdN&ga=1",
  },

  {
    id: 10000000000135,
    title: "ONEIL, KANVISE, Yovalia - Rampampam",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVzwEAAAAAAe-Dg2ZF8n067mdDmgvBWw0?e=PSiX2S&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVzwEAAAAAAe-Dg2ZF8n067mdDmgvBWw0?e=PSiX2S&download=1",
    category: "monthly",
    image: "images/poto-137.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.79,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FONEIL%2C%20KANVISE%2C%20Yovalia%20%2D%20Rampampam%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=aqEnkf&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZnMFFLVUFjN3dBNklzUnpvP2U9YXFFbmtm&ga=1",
  },

  {
    id: 10000000000136,
    title: "Numb (Nito-Onna, Symptrom Cover)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVHAIAAAAAATsnypcacpMJ1PHXKyoWGdc?e=uHXfpe&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVHAIAAAAAATsnypcacpMJ1PHXKyoWGdc?e=uHXfpe&download=1",
    category: "monthly",
    image: "images/poto-136.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 5.19,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FNumb%20%28Nito%2DOnna%2C%20Symptrom%20Cover%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=ftILEL&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZoQlRRMFZIclhrdWlWdkxpP2U9ZnRJTEVM&ga=1",
  },

  {
    id: 10000000000137,
    title: "No Money (Nito-Onna, EMRSV Cover)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVGQIAAAAAAXNRaC4BbyTBeMJiYmgUJ5E?e=hX52QR&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVGQIAAAAAAXNRaC4BbyTBeMJiYmgUJ5E?e=hX52QR&download=1",
    category: "monthly",
    image: "images/poto-135.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.35,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FNo%20Money%20%28Nito%2DOnna%2C%20EMRSV%20Cover%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=SyieVX&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZoQkxXcTFUNjZVck53Q0ctP2U9U3lpZVZY&ga=1",
  },

  {
    id: 10000000000138,
    title: "Minelli - Drinks On MI",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVEAIAAAAAAY_U1V5agBRbvr9fE6hjKxY?e=qXhjlU&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVEAIAAAAAAY_U1V5agBRbvr9fE6hjKxY?e=qXhjlU&download=1",
    category: "monthly",
    image: "images/poto-134.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.01,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FMinelli%20%2D%20Drinks%20On%20MI%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=pGL4hS&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZoQWlHbVBENEhvOVI0Z3ItP2U9cEdMNGhT&ga=1",
  },

  {
    id: 10000000000139,
    title: "Mareus, VISERLE & Ioná - The Motto",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVDgIAAAAAAfENH1oEr20cRzAKKA4XFpo?e=3W11Nw&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVDgIAAAAAAfENH1oEr20cRzAKKA4XFpo?e=3W11Nw&download=1",
    category: "monthly",
    image: "images/poto-133.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.32,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FMareus%2C%20VISERLE%20%26%20Ion%C3%A1%20%2D%20The%20Motto%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=f5x9J9&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZoQWJZSGR5eGtJVFVJcWxIP2U9ZjV4OUo5&ga=1",
  },

  {
    id: 10000000000140,
    title: "Marbow, Tomas Wolf & Aneese - My Head & My Heart",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVDQIAAAAAAXvT7DvrZaiGMd3IRDbq0iE?e=rRPpSw&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVDQIAAAAAAXvT7DvrZaiGMd3IRDbq0iE?e=rRPpSw&download=1",
    category: "monthly",
    image: "images/poto-132.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.03,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FMarbow%2C%20Tomas%20Wolf%20%26%20Aneese%20%2D%20My%20Head%20%26%20My%20Heart%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=NPFabr&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZoQVY3X0VoajdRa1JnQjktP2U9TlBGYWJy&ga=1",
  },

  {
    id: 10000000000141,
    title: "LIZOT - On The Move (feat. PRISKA)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVCwIAAAAAAWaWdbb8sjEg7X1EZiQTo38?e=pLlRcU&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVCwIAAAAAAWaWdbb8sjEg7X1EZiQTo38?e=pLlRcU&download=1",
    category: "monthly",
    image: "images/poto-131.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.51,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FLIZOT%20%2D%20On%20The%20Move%20%28feat%2E%20PRISKA%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=YjGgK7&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZoQVBkc2dsQTF6aHNxUHA5P2U9WWpHZ0s3&ga=1",
  },

  {
    id: 10000000000142,
    title: "KLTR - Levántate",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVAgIAAAAAAWN-Gjbdqf-9WJYkkwfSggA?e=6VQTMu&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVAgIAAAAAAWN-Gjbdqf-9WJYkkwfSggA?e=6VQTMu&download=1",
    category: "monthly",
    image: "images/poto-130.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.26,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FKLTR%20%2D%20Lev%C3%A1ntate%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=QxkJQ6&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZnM3k5WmxlTjJmTTJDVF9UP2U9UXhrSlE2&ga=1",
  },

  {
    id: 10000000000143,
    title: "Kim Petras & Nicki Minaj - Alone",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVAQIAAAAAAfHU2OTIyh-CJCmWPxxltCs?e=RKV2jE&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVAQIAAAAAAfHU2OTIyh-CJCmWPxxltCs?e=RKV2jE&download=1",
    category: "monthly",
    image: "images/poto-129.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.57,
    files: "02",
    version: "0.3",
    downloadURL: "https://1drv.ms/f/c/151943d63749d2ee/IgDu0kk31kMZIIAV-gEAAAAAATvCbLP1mEME8TOjdaaEHUk?e=HrC9r3",
  },

  {
    id: 10000000000144,
    title: "JEF FOSTER X CROP KID X SVKLZ - Move",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVPwIAAAAAAXWPXD3yUrgd0CQJVnux9v8?e=L5IPUs&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVPwIAAAAAAXWPXD3yUrgd0CQJVnux9v8?e=L5IPUs&download=1",
    category: "monthly",
    image: "images/poto-128.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 5.06,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FJEF%20FOSTER%20X%20CROP%20KID%20X%20SVKLZ%20%2D%20Move%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=aCdNbA&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZoRDFxS0RfaXpocVlUcWczP2U9YUNkTmJB&ga=1",
  },

  {
    id: 10000000000145,
    title: "Jax Jones, Fireboy DML - Me and My Guitar",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVAAIAAAAAAfWP2QwNj6Ikanihyu8Aezw?e=Q1KXKU&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVAAIAAAAAAfWP2QwNj6Ikanihyu8Aezw?e=Q1KXKU&download=1",
    category: "monthly",
    image: "images/poto-127.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.05,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FJax%20Jones%2C%20Fireboy%20DML%20%2D%20Me%20and%20My%20Guitar%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=QiiYNa&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZnM25oUllXLVA0OG82VXJGP2U9UWlpWU5h&ga=1",
  },

  {
    id: 10000000000146,
    title: "J Balvin, USHER, DJ Khaled - Dientes",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAV_gEAAAAAAXvTa6mAwtbd29pdQke4fno?e=1lR4HD&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAV_gEAAAAAAXvTa6mAwtbd29pdQke4fno?e=1lR4HD&download=1",
    category: "monthly",
    image: "images/poto-126.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.34,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FJ%20Balvin%2C%20USHER%2C%20DJ%20Khaled%20%2D%20Dientes%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=TuUhDv&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZnM2VwOGFYbnkxdllBM1JvP2U9VHVVaER2&ga=1",
  },

  {
    id: 10000000000147,
    title: "ISAEV & Nito-Onna - Into You",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVUgIAAAAAAWkptCRLV4LmVu6Eefa3bXo?e=b8paav&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVUgIAAAAAAWkptCRLV4LmVu6Eefa3bXo?e=b8paav&download=1",
    category: "monthly",
    image: "images/poto-125.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.06,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FISAEV%20%26%20Nito%2DOnna%20%2D%20Into%20You%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=t3j2wr&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZoRkR4T1BUdFpJQVRHSzBFP2U9dDNqMndy&ga=1",
  },

  {
    id: 10000000000148,
    title: "In Da Club (New Beat Order, Ozlig, Bladez feat. Benni Hunnit Cover)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVPAIAAAAAAapaLK3eveZaXbcvRWCM3aw?e=WyPDsK&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVPAIAAAAAAapaLK3eveZaXbcvRWCM3aw?e=WyPDsK&download=1",
    category: "monthly",
    image: "images/poto-124.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.81,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FIn%20Da%20Club%20%28New%20Beat%20Order%2C%20Ozlig%2C%20Bladez%20feat%2E%20Benni%20Hunnit%20Cover%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=aN2WOn&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZoRE91SnhJOEZHejhHbzhHP2U9YU4yV09u&ga=1",
  },

  {
    id: 10000000000149,
    title: "Ilkay Sencan & Olivia Addams - OMG (Oh My God)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAV9QEAAAAAAVrTWLxijf1n1AATtIBVsto?e=3XZnFx&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAV9QEAAAAAAVrTWLxijf1n1AATtIBVsto?e=3XZnFx&download=1",
    category: "monthly",
    image: "images/poto-123.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.82,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FIlkay%20Sencan%20%26%20Olivia%20Addams%20%2D%20OMG%20%28Oh%20My%20God%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=gB75pL&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZnMjB4cHVnTThrZGVibTl4P2U9Z0I3NXBM&ga=1",
  },

  {
    id: 10000000000150,
    title: "I’m Blue (B Martin, Capri, PACANI Cover)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAV9AEAAAAAAXEzDjI_asZVOb0VYqqP4tY?e=0MFlGm&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAV9AEAAAAAAXEzDjI_asZVOb0VYqqP4tY?e=0MFlGm&download=1",
    category: "monthly",
    image: "images/poto-122.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.77,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FI%E2%80%99m%20Blue%20%28B%20Martin%2C%20Capri%2C%20PACANI%20Cover%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=9kHhFn&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZnMnp1VlRnZTFwQ2hJZ2g5P2U9OWtIaEZu&ga=1",
  },

  {
    id: 10000000000151,
    title: "Harddope, The Kith - Nightlight",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVTQIAAAAAAX06RaOtEk4DlR0HYqDlaXQ?e=u4VsVj&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVTQIAAAAAAX06RaOtEk4DlR0HYqDlaXQ?e=u4VsVj&download=1",
    category: "monthly",
    image: "images/poto-121.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.26,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FHarddope%2C%20The%20Kith%20%2D%20Nightlight%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=H8i0AC&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZoRXJwUEwtdzhJcllPT2ZxP2U9SDhpMEFD&ga=1",
  },

  {
    id: 10000000000152,
    title: "Dua Lipa - Dance The Night",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAV8gEAAAAAATjzy1uqI0dmH0j722LdAU0?e=zTlNiw&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAV8gEAAAAAATjzy1uqI0dmH0j722LdAU0?e=zTlNiw&download=1",
    category: "monthly",
    image: "images/poto-120.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.39,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FDua%20Lipa%20%2D%20Dance%20The%20Night%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=QpjCxL&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZnMnBMMXAwRW9WU1U4OFk0P2U9UXBqQ3hM&ga=1",
  },

  {
    id: 10000000000153,
    title: "Davido - UNAVAILABLE ft. Musa Keys",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAV8AEAAAAAAVDvDaMPJLHpKXHJe_ubEJw?e=ySDHbT&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAV8AEAAAAAAVDvDaMPJLHpKXHJe_ubEJw?e=ySDHbT&download=1",
    category: "monthly",
    image: "images/poto-119.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.26,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FDavido%20%2D%20UNAVAILABLE%20ft%2E%20Musa%20Keys%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=QKBKbJ&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZnMmV4V0pxaDBHcnRSMWJoP2U9UUtCS2JK&ga=1",
  },

  {
    id: 10000000000154,
    title: "David Guetta, Anne-Marie, Coi Leray - Baby Don’t Hurt Me",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVwgEAAAAAAcwGaLeBQ6ToMfIXAbzB290?e=tfSPI1&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVwgEAAAAAAcwGaLeBQ6ToMfIXAbzB290?e=tfSPI1&download=1",
    category: "monthly",
    image: "images/poto-118.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.83,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FDavid%20Guetta%2C%20Anne%2DMarie%2C%20Coi%20Leray%20%2D%20Baby%20Don%E2%80%99t%20Hurt%20Me%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=ZfP4EL&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZnenlOaG5IOUxCTnlaSVlGP2U9WmZQNEVM&ga=1",
  },

  {
    id: 10000000000155,
    title: "David Guetta & Becky Hill & Ella Henderson - Crazy What Love Can Do (A7S Remix)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVQgIAAAAAAUFw4hRkb1FShi_Rr-2ykzI?e=s8Oa1g&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVQgIAAAAAAUFw4hRkb1FShi_Rr-2ykzI?e=s8Oa1g&download=1",
    category: "monthly",
    image: "images/poto-117.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.11,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FDavid%20Guetta%20%26%20Becky%20Hill%20%26%20Ella%20Henderson%20%2D%20Crazy%20What%20Love%20Can%20Do%20%28A7S%20Remix%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=jgzGtu&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZoRUQ0ZEhWSzV2UmVhdVVLP2U9amd6R3R1&ga=1",
  },

  {
    id: 10000000000156,
    title: "Can’t Feel My Face (IntoAlter, PACANI, DVO Cover)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAV5gEAAAAAAbY92GNYginyKNfH3CtnEdA?e=hmRRev&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAV5gEAAAAAAbY92GNYginyKNfH3CtnEdA?e=hmRRev&download=1",
    category: "monthly",
    image: "images/poto-115.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.19,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FCan%E2%80%99t%20Feel%20My%20Face%20%28IntoAlter%2C%20PACANI%2C%20DVO%20Cover%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=0WdfKx&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZnMkU4bWtxaEYycmJ0UkNCP2U9MFdkZkt4&ga=1",
  },

  {
    id: 10000000000157,
    title: "BLXSTR - Paka Poka",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAV5QEAAAAAAWlU8OcClRRdFhtMgrRzGhA?e=yLEbtR&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAV5QEAAAAAAWlU8OcClRRdFhtMgrRzGhA?e=yLEbtR&download=1",
    category: "monthly",
    image: "images/poto-114.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 5.09,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FBLXSTR%20%2D%20Paka%20Poka%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=GJ0pQ6&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZnMTdpeEU4Rnh0SWpzUm10P2U9R0owcFE2&ga=1",
  },

  {
    id: 10000000000158,
    title: "Bella Poarch - Dolls",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAV3AEAAAAAAYlakonewnoXj3c0fJFYkr0?e=cx8Zdf&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAV3AEAAAAAAYlakonewnoXj3c0fJFYkr0?e=cx8Zdf&download=1",
    category: "monthly",
    image: "images/poto-113.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 2.64,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FBella%20Poarch%20%2D%20Dolls%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=GkTMY3&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZnMWd4ajRoYS1kWGw5TGxPP2U9R2tUTVkz&ga=1",
  },

  {
    id: 10000000000159,
    title: "BAD NINJA - Are you Ready",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAV3QEAAAAAAaFFHQLbL34B5TFCuoVUa1Q?e=Z4KZD6&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAV3QEAAAAAAaFFHQLbL34B5TFCuoVUa1Q?e=Z4KZD6&download=1",
    category: "monthly",
    image: "images/poto-112.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.38,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FBAD%20NINJA%20%2D%20Are%20you%20Ready%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=XMCUmp&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZnMWFmLTNNZVZpZ0dFak96P2U9WE1DVW1w&ga=1",
  },

  {
    id: 10000000000160,
    title: "Asketa & Natan Chaim - More",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVtgEAAAAAAUigVuQAxHWvaM8bnjrVokU?e=8sX72x&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVtgEAAAAAAUigVuQAxHWvaM8bnjrVokU?e=8sX72x&download=1",
    category: "monthly",
    image: "images/poto-111.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.01,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FAsketa%20%26%20Natan%20Chaim%20%2D%20More%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=QjnNZM&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZnekZBYnllZ3dOamItci1zP2U9UWpuTlpN&ga=1",
  },

  {
    id: 10000000000161,
    title: "Alban Chela, Marin Hoxha, Veronica Bravo - Your Love",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVuAEAAAAAAcrvW86xpb0mVSl1dDXVGF4?e=5KIKnl&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVuAEAAAAAAcrvW86xpb0mVSl1dDXVGF4?e=5KIKnl&download=1",
    category: "monthly",
    image: "images/poto-109.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FAlban%20Chela%2C%20Marin%20Hoxha%2C%20Veronica%20Bravo%20%2D%20Your%20Love%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=HOBnGv&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZneThiWWZvUVpuUUdPZXJOP2U9SE9Cbkd2&ga=1",
  },

  {
    id: 10000000000162,
    title: "HVME - GOOSEBUMPS",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVTwIAAAAAAV_buDWCsTuGfqLcEB9jSMc?e=Ue1fC2&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVTwIAAAAAAV_buDWCsTuGfqLcEB9jSMc?e=Ue1fC2&download=1",
    category: "monthly",
    image: "images/poto-62.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.17,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FHVME%20%2D%20GOOSEBUMPS%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=ZfFj9t&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZoRXNwN1V6R2E3dzZnNlNlP2U9WmZGajl0&ga=1",
  },

  {
    id: 10000000000163,
    title: "Imagine Dragons - Bones",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAV9gEAAAAAAVK5eO4ltAffLAOixwiHfrI?e=9dhfPD&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAV9gEAAAAAAVK5eO4ltAffLAOixwiHfrI?e=9dhfPD&download=1",
    category: "monthly",
    image: "images/poto-61.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.28,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FImagine%20Dragons%20%2D%20Bones%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=UHWJn6&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZnMl9HbEhEVUI0UmJTUm10P2U9VUhXSm42&ga=1",
  },

  {
    id: 10000000000164,
    title: "Clouded - Bad Habits (feat. AMALINE)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVwQEAAAAAARRG2Gty8ORaahYywhZqf9w?e=kgPXse&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVwQEAAAAAARRG2Gty8ORaahYywhZqf9w?e=kgPXse&download=1",
    category: "monthly",
    image: "images/poto-60.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.85,
    files: "02",
    version: "0.3",
    downloadURL: "https://1drv.ms/f/c/151943d63749d2ee/IgDu0kk31kMZIIAVugEAAAAAARfvqDeyDx3siGe-YK_P-aE?e=UVRd0G",
  },

  {
    id: 10000000000165,
    title: "I Kissed A Girl (R3YAN & Milan Gavris Cover)",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVwwEAAAAAASvELMqcij7vYcky2S_TJ00?e=2IaoSS&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVwwEAAAAAASvELMqcij7vYcky2S_TJ00?e=2IaoSS&download=1",
    category: "monthly",
    image: "images/poto-58.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.45,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FI%20Kissed%20A%20Girl%20%28R3YAN%20%26%20Milan%20Gavris%20Cover%29%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=t98f9N&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZnejdQNFlJcGhibWJjSHhYP2U9dDk4ZjlO&ga=1",
  },

  {
    id: 10000000000166,
    title: "Britt Lari & Ray Le Fanue - What I Want",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAoBriakKf9Q5HvI5gC0vapASbJ8ACbRKKhHSrKIC8Max0?e=mG1fjW&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQAoBriakKf9Q5HvI5gC0vapASbJ8ACbRKKhHSrKIC8Max0?e=mG1fjW&download=1",
    category: "monthly",
    image: "images/poto-56.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 3.65,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FBritt%20Lari%20%26%20Ray%20Le%20Fanue%20%2D%20What%20I%20Want%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=6gjHJu&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZnelA2Q2RPNkpKdi1DSHdqP2U9NmdqSEp1&ga=1",
  },

  {
    id: 10000000000167,
    title: "RetroVision - Be With You",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVIAIAAAAAAfyEVJgGHmm_QAj1CH8FSUg?e=gqDtcW&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVIAIAAAAAAfyEVJgGHmm_QAj1CH8FSUg?e=gqDtcW&download=1",
    category: "monthly",
    image: "images/poto-54.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.11,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FRetroVision%20%2D%20Be%20With%20You%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=lyLZey&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZoQmVtcFZ2Q2h1RG5zaVlaP2U9bHlMWmV5&ga=1",
  },

  {
    id: 10000000000168,
    title: "SOFI TUKKER - Swing",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVJgIAAAAAAXu7DKBbJV2K-USYSdsdk_M?e=bLsdkF&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVJgIAAAAAAXu7DKBbJV2K-USYSdsdk_M?e=bLsdkF&download=1",
    category: "monthly",
    image: "images/poto-52.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.27,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FSOFI%20TUKKER%20%2D%20Swing%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=aYmqN2&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZoQjByQWdSbVVhcUNkcjhrP2U9YVltcU4y&ga=1",
  },

  {
    id: 10000000000169,
    title: "MOHA & MEQQ - Times",
    audioURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVEQIAAAAAAenBH2PT40jOmp7R8OaYx5Y?e=RTtbbZ&download=1",
    fileDownloadURL: "https://1drv.ms/u/c/151943d63749d2ee/IQDu0kk31kMZIIAVEQIAAAAAAenBH2PT40jOmp7R8OaYx5Y?e=RTtbbZ&download=1",
    category: "monthly",
    image: "images/poto-51.jpg",
    frequency: "44100 Hz",
    bitrate: "192 kbit/s",
    size: 4.75,
    files: "02",
    version: "0.3",
    downloadURL: "https://onedrive.live.com/?id=%2Fpersonal%2F151943d63749d2ee%2FDocuments%2FMonthly%20Special%2FMOHA%20%26%20MEQQ%20%2D%20Times%20%5B8D%20ANIIMS%5D&listurl=%2Fpersonal%2F151943d63749d2ee%2FDocuments&ithint=folder&e=DZNBYU&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2YvcyFBdTdTU1RmV1F4a1ZoQXF5TjZWZzE5YXpsOFVYP2U9RFpOQllV&ga=1",
  },
];


/* =====================================
   DOM ELEMENTS
===================================== */

const albumGrid = document.getElementById("albumGrid");

const searchInput = document.getElementById("searchInput");

const categoryFilter = document.getElementById("categoryFilter");

const sortFilter = document.getElementById("sortFilter");

const pagination = document.getElementById("pagination");

const resultCount = document.getElementById("resultCount");

const emptyState = document.getElementById("emptyState");

let currentPage = 1;

/* =====================================
   FAVOURITE ALBUMS
===================================== */

let favourites = [];

try {
  const saved = JSON.parse(
    localStorage.getItem("8d-aniims-favourites") || "[]",
  );

  favourites = Array.isArray(saved) ? saved : [];
} catch (error) {
  favourites = [];
}

function toggleFavourite(id) {
  if (favourites.includes(id)) {
    favourites = favourites.filter((favourite) => favourite !== id);

    showToast("Album removed from favourites.");
  } else {
    favourites.push(id);

    showToast("Album added to favourites.");
  }

  try {
    localStorage.setItem("8d-aniims-favourites", JSON.stringify(favourites));
  } catch (error) {
    // Favourites remain available for this session.
  }

  renderAlbums();
}

/* =====================================
   FILTER AND SEARCH
===================================== */

function getFilteredAlbums() {
  const search = searchInput.value.trim().toLowerCase();

  const category = categoryFilter.value;

  const sort = sortFilter.value;

  let filtered = albums.filter((album) => {
    const matchesSearch = album.title.toLowerCase().includes(search);

    let matchesCategory = true;

    if (category === "favourites") {
      matchesCategory = favourites.includes(album.id);
    } else if (category !== "all") {
      matchesCategory = album.category === category;
    }

    return matchesSearch && matchesCategory;
  });

  if (sort === "oldest") {
    filtered.reverse();
  } else if (sort === "az") {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sort === "size") {
    filtered.sort((a, b) => a.size - b.size);
  }

  return filtered;
}

/* =====================================
   GENERATE ALBUM CARDS
===================================== */


/* Shared online player. Each album can supply its own audioURL. */
const albumPlayer = document.getElementById("albumPlayer");
const playerControl = (name) => albumPlayer.querySelector('[data-player="' + name + '"]');
const albumAudio = playerControl("audio");
const playerSeek = playerControl("seek");
const playerPlay = playerControl("play");
const playerStatus = playerControl("status");
const playerVolume = playerControl("volume");
const playerWave = playerControl("wave");
albumAudio.volume = Number(playerVolume.value) / 100;

for (let index = 0; index < 45; index += 1) {
  const bar = document.createElement("span");
  bar.style.setProperty("--bar-height", (9 + (index * 19 % 39)) + "px");
  playerWave.appendChild(bar);
}

function formatPlayerTime(seconds) {
  const wholeSeconds = Number.isFinite(seconds) ? Math.floor(seconds) : 0;
  return Math.floor(wholeSeconds / 60) + ":" + String(wholeSeconds % 60).padStart(2, "0");
}

function updateAlbumPlayer() {
  const duration = albumAudio.duration;
  const canSeek = Number.isFinite(duration) && duration > 0;
  playerSeek.disabled = !canSeek;
  playerSeek.max = canSeek ? duration : 1;
  playerSeek.value = canSeek ? albumAudio.currentTime : 0;
  playerControl("elapsed").textContent = formatPlayerTime(albumAudio.currentTime);
  playerControl("duration").textContent = formatPlayerTime(duration);
  playerPlay.textContent = albumAudio.paused ? "▶" : "Ⅱ";
  playerPlay.setAttribute("aria-label", albumAudio.paused ? "Play" : "Pause");
  playerSeek.style.setProperty("--fill", (canSeek ? albumAudio.currentTime / duration * 100 : 0) + "%");
  const progress = canSeek ? albumAudio.currentTime / duration : 0;
  Array.from(playerWave.children).forEach((bar, index, bars) => {
    bar.classList.toggle("passed", (index + 1) / bars.length <= progress);
  });
}

const playableAlbums = albums.filter((album) => album.audioURL?.trim());
let activeAlbumIndex = -1;
let currentPlayerAlbum;
let shuffleEnabled = false;

function openAlbumPlayer(album) {
  albumAudio.pause();
  currentPlayerAlbum = album;
  playerControl("favourite").setAttribute("aria-pressed", String(favourites.includes(album.id)));
  setAlbumLoop(false);
  activeAlbumIndex = playableAlbums.indexOf(album);
  playerControl("previous").disabled = activeAlbumIndex <= 0;
  playerControl("next").disabled =
    activeAlbumIndex < 0 || activeAlbumIndex >= playableAlbums.length - 1;
  document.getElementById("albumPlayerTitle").textContent = album.title;
  playerControl("cover").src = album.image;
  albumPlayer.style.setProperty(
    "--album-background",
    `url("${album.image}")`
);
  playerControl("format").textContent = "8D Audio - Version " + album.version;

  const audioURL = album.audioURL?.trim();
  playerControl("controls").hidden = !audioURL;
  playerStatus.textContent = audioURL ? "" : "Streaming is unavailable for this album.Coming soon process. You can still open the album download.";
  const download = playerControl("download");
  const file = getAlbumDownloadFile(album);
  const folder = album.downloadURL;
  download.hidden = !file && !folder;
  download.href = file?.href || folder || "#";
  download.textContent = file ? "Download MP3" : "Open album folder";
  if (file && file.origin === location.origin) download.download = "";
  else download.removeAttribute("download");
  download.target = file ? "_self" : "_blank";
  if (audioURL) albumAudio.src = audioURL;
  else { albumAudio.removeAttribute("src"); albumAudio.load(); }
  updateAlbumPlayer();
  if (!albumPlayer.open) albumPlayer.showModal();
}

for (const [name, offset] of [["previous", -1], ["next", 1]]) {
  playerControl(name).addEventListener("click", () => {
    const choices = playableAlbums.filter(a => a !== currentPlayerAlbum);
    const nextAlbum = shuffleEnabled && choices.length ? choices[Math.floor(Math.random() * choices.length)] : playableAlbums[activeAlbumIndex + offset];
    if (nextAlbum) openAlbumPlayer(nextAlbum);
  });
}

const playerLoop = playerControl("loop");

function setAlbumLoop(enabled) {
  albumAudio.loop = enabled;
  playerLoop.setAttribute("aria-pressed", String(enabled));
}

playerLoop.addEventListener("click", () => setAlbumLoop(!albumAudio.loop));

playerControl("close").addEventListener("click", () => albumPlayer.close());
albumPlayer.addEventListener("close", () => {
  setAlbumLoop(false);
  albumAudio.pause();
  albumAudio.removeAttribute("src");
  albumAudio.load();
});

playerPlay.addEventListener("click", async () => {
  if (!albumAudio.paused) {
    albumAudio.pause();
    return;
  }
  try {
    playerStatus.textContent = "";
    document.getElementById("backgroundMusic")?.pause();
    await albumAudio.play();
  } catch (error) {
    if (albumPlayer.open && error.name !== "AbortError") {
      playerStatus.textContent = "This audio could not play. Try the album download.";
    }
  }
});

playerSeek.addEventListener("input", () => {
  if (!playerSeek.disabled) albumAudio.currentTime = Number(playerSeek.value);
});
playerVolume.addEventListener("input", () => {
  albumAudio.volume = Number(playerVolume.value) / 100;
});
["loadedmetadata", "durationchange", "timeupdate", "play", "pause", "ended", "emptied"].forEach((event) => {
  albumAudio.addEventListener(event, updateAlbumPlayer);
});
albumAudio.addEventListener("error", () => {
  playerStatus.textContent = "This audio could not load. Try the album download.";
});

function createAlbumCard(album) {
  const isFavourite = favourites.includes(album.id);

  const categoryName =
    album.category === "monthly" ? "Monthly Special" : "Celebration Album";

  const card = document.createElement("article");

  card.className = "library-card";

  card.innerHTML = `

        <div class="album-cover">

            <img src="${album.image}"
                 alt="${album.title}"
                 loading="lazy">

            <span class="album-version-badge">
                8D AUDIO
            </span>

            <button class="favourite-btn
                    ${isFavourite ? "selected" : ""}"

                    aria-label="Favourite ${album.title}"

                    aria-pressed="${isFavourite}">

                ${isFavourite ? "♥" : "♡"}

            </button>

        </div>

        <div class="album-card-content">

            <span class="album-category">
                ${categoryName}
            </span>

            <h3>${album.title}</h3>

            <div class="album-specifications">

                <div class="album-spec">

                    <span>Frequency</span>

                    <strong>${album.frequency}</strong>

                </div>

                <div class="album-spec">

                    <span>Bitrate</span>

                    <strong>${album.bitrate}</strong>

                </div>

                <div class="album-spec">

                    <span>Album Size</span>

                    <strong>${album.size} MB</strong>

                </div>

                <div class="album-spec">

                    <span>Files</span>

                    <strong>${album.files}</strong>

                </div>

            </div>

            <div class="album-version">

                <span>8D Version</span>

                <strong>${album.version}</strong>

            </div>

            <button type="button" class="download-btn album-listen-btn">Open player</button>

            <button type="button" class="download-btn">

                <svg viewBox="0 0 24 24"
                     fill="none"
                     stroke="currentColor"
                     stroke-width="1.8">

                    <path d="M12 3v12"/>

                    <path d="m7 10 5 5 5-5"/>

                    <path d="M4 16v4h16v-4"/>

                </svg>

                ${getAlbumDownloadFile(album) ? "Download MP3" : "Download Album"}

            </button>

        </div>

    `;

  card.querySelector(".favourite-btn").addEventListener("click", () => {
    toggleFavourite(album.id);
  });

  card.querySelector(".album-listen-btn").addEventListener("click", () => {
    openAlbumPlayer(album);
  });

  card.querySelector(".download-btn:not(.album-listen-btn)").addEventListener("click", () => {
    downloadAlbum(album);
  });

  return card;
}

/* =====================================
   DISPLAY ALBUMS
===================================== */

function renderAlbums() {
  const filtered = getFilteredAlbums();

  const totalPages = Math.ceil(filtered.length / CONFIG.albumsPerPage);

  currentPage = Math.max(1, Math.min(currentPage, totalPages));

  const start = (currentPage - 1) * CONFIG.albumsPerPage;

  const end = start + CONFIG.albumsPerPage;

  const visibleAlbums = filtered.slice(start, end);

  albumGrid.innerHTML = "";

  resultCount.textContent = `${filtered.length} albums found`;

  emptyState.hidden = filtered.length !== 0;

  visibleAlbums.forEach((album) => {
    albumGrid.appendChild(createAlbumCard(album));
  });

  renderPagination(totalPages);
}

/* =====================================
   PAGINATION
===================================== */

function renderPagination(totalPages) {
  pagination.innerHTML = "";

  if (totalPages <= 1) {
    return;
  }

  function createPageButton(label, page, disabled) {
    const button = document.createElement("button");

    button.className = "page-btn";

    button.textContent = label;

    button.disabled = disabled;

    if (label === String(currentPage)) {
      button.classList.add("active");

      button.setAttribute("aria-current", "page");
    }

    button.addEventListener("click", () => {
      currentPage = page;

      renderAlbums();

      document.getElementById("albumLibrary").scrollIntoView({
        behavior: "smooth",
      });
    });

    pagination.appendChild(button);
  }

  createPageButton("←", currentPage - 1, currentPage === 1);

  for (let page = 1; page <= totalPages; page++) {
    createPageButton(String(page), page, false);
  }

  createPageButton("→", currentPage + 1, currentPage === totalPages);
}

/* =====================================
   DOWNLOAD SYSTEM
===================================== */

function openExternal(url) {
  try {
    const destination = new URL(url);

    if (destination.protocol !== "https:" && destination.protocol !== "http:") {
      throw new Error("Invalid URL");
    }

    window.open(destination.href, "_blank", "noopener,noreferrer");

    return true;
  } catch (error) {
    return false;
  }
}

function getAlbumDownloadFile(album) {
  const source = album.fileDownloadURL?.trim() || album.audioURL?.trim();
  if (!source) return null;

  try {
    const url = new URL(source, document.baseURI);
    const supported = ["https:", "http:", "file:"].includes(url.protocol);
    if (!supported) return null;
    return album.fileDownloadURL?.trim() || url.origin === location.origin ? url : null;
  } catch {
    return null;
  }
}

function downloadAlbum(album) {
  const file = getAlbumDownloadFile(album);
  if (file) {
    const link = document.createElement("a");
    link.href = file.href;
    if (file.origin === location.origin) link.download = "";
    document.body.append(link);
    link.click();
    link.remove();
    return;
  }

  if (!album.downloadURL) {
    showToast("This album is not available for download yet.");

    return;
  }

  const opened = openExternal(album.downloadURL);

  if (opened) {
    showToast(`Opening ${album.title} download...`);
  } else {
    showToast("Download link is unavailable.");
  }
}

/* =====================================
   TOAST NOTIFICATIONS
===================================== */

let toastTimer;

function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;

  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

/* =====================================
   SEARCH AND FILTER EVENTS
===================================== */

function updateFilters() {
  currentPage = 1;

  renderAlbums();
}

searchInput.addEventListener("input", updateFilters);

categoryFilter.addEventListener("change", updateFilters);

sortFilter.addEventListener("change", updateFilters);

document.getElementById("resetFilters").addEventListener("click", () => {
  searchInput.value = "";

  categoryFilter.value = "all";

  sortFilter.value = "latest";

  updateFilters();
});

/* =====================================
   MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    navLinks.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");
  }
});


/* =====================================
   INITIALIZE WEBSITE
===================================== */

document.getElementById("totalAlbums").textContent = albums.length;

document.getElementById("year").textContent = new Date().getFullYear();

renderAlbums();

/* =================================
   AUTOMATIC COPYRIGHT YEAR
================================= */

document.getElementById("year").textContent = new Date().getFullYear();



(() => {

    const music = document.getElementById("backgroundMusic");
    const button = document.getElementById("soundToggle");
    const icon = document.getElementById("soundIcon");
    const text = document.getElementById("soundText");

    if (!music || !button || !icon || !text) return;

    // Background music volume
    music.volume = 0.3;

    // Sound button interface
    function updateButton() {

        const playing = !music.paused;

        icon.textContent = playing ? "🔊" : "🔇";

        text.textContent = playing
            ? "SOUND ON"
            : "SOUND OFF";

        button.classList.toggle("playing", playing);

        button.setAttribute("aria-pressed", playing);

    }

    // Play background music
    async function playMusic() {

        try {
            await music.play();
        } catch (error) {
            console.log("Autoplay blocked by browser.");
        }

        updateButton();

    }

    // Sound ON / OFF button
    button.addEventListener("click", async () => {

        if (music.paused) {

            localStorage.setItem("aniimsSound", "on");

            await playMusic();

        } else {

            music.pause();

            localStorage.setItem("aniimsSound", "off");

        }

        updateButton();

    });

    // Automatically play when page loads
    if (localStorage.getItem("aniimsSound") !== "off") {

        playMusic();

    } else {

        music.autoplay = false;
        music.pause();

    }

    // Update interface
    music.addEventListener("play", updateButton);
    music.addEventListener("pause", updateButton);

    updateButton();

})();


(() => {
  const title = document.getElementById("albumPlayerTitle");
  if (!title) return;
  const player = title.closest("dialog");
  if (!player) return;

  function updateTitle() {
    if (!player.open) return;
    const label = title.textContent;
    let text = title.querySelector(".album-player-title-text");

    if (!text) {
      text = document.createElement("span");
      text.className = "album-player-title-text";
      text.textContent = label;
      title.replaceChildren(text);
    }

    const width = title.clientWidth;
    if (!width) return;
    text.style.maxWidth = "none";
    const distance = Math.ceil(text.getBoundingClientRect().width);
    text.style.removeProperty("max-width");
    const overflow = distance > width + 1;
    title.classList.toggle("is-scrolling", overflow);
    if (!overflow) return;

    text.style.setProperty("--title-start", ((width + distance) / 2) + "px");
    text.style.setProperty("--title-end", (-(width + distance) / 2) + "px");
    text.style.setProperty("--title-duration", Math.max(6, (width + distance) / 65) + "s");
  }

  new MutationObserver(updateTitle).observe(title, { childList: true, characterData: true, subtree: true });
  new MutationObserver(updateTitle).observe(player, { attributes: true, attributeFilter: ["open"] });
  if ("ResizeObserver" in window) new ResizeObserver(updateTitle).observe(title);
  if (document.fonts) document.fonts.ready.then(updateTitle);
  updateTitle();
})();

playerControl("favourite").addEventListener("click", () => { if (!currentPlayerAlbum) return; toggleFavourite(currentPlayerAlbum.id); playerControl("favourite").setAttribute("aria-pressed", String(favourites.includes(currentPlayerAlbum.id))); });
playerControl("shuffle").addEventListener("click", () => { shuffleEnabled = !shuffleEnabled; playerControl("shuffle").setAttribute("aria-pressed", String(shuffleEnabled)); });
function syncPlayerVolume(){playerVolume.style.setProperty("--fill", (albumAudio.muted ? 0 : albumAudio.volume * 100) + "%"); playerControl("mute").setAttribute("aria-pressed", String(albumAudio.muted)); playerControl("mute").setAttribute("aria-label", albumAudio.muted ? "Unmute" : "Mute");}
playerControl("mute").addEventListener("click", () => {albumAudio.muted = !albumAudio.muted; syncPlayerVolume();});
playerVolume.addEventListener("input", () => {albumAudio.muted = false; syncPlayerVolume();});
albumAudio.addEventListener("volumechange", syncPlayerVolume); syncPlayerVolume();
playerControl("cover").src = album.image;


