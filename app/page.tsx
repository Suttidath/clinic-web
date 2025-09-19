import { Typography } from "@mui/material";

export default function Home() {
  return (
    <div>
      <Typography variant="h4" gutterBottom>
        สวัสดีครับ
      </Typography>
      <p className="text-primary-light dark:text-primary-dark">Welcome to your dashboard!</p>
      <div className="text-xl">
        นี่คือฟอนต์ Noto Sans Thai จาก Google Fonts
      </div>
    </div>
  );
}
