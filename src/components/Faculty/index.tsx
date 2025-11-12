'use client';
import styles from './Faculty.module.css';

export default function Faculty() {
  const facultyMembers = [
    {
      name: 'Dr. Avinash Kumar',
      subject: 'Political Science & Polity',
      experience: '15+ Years Experience',
      photo: 'https://randomuser.me/api/portraits/men/46.jpg',
      videoThumbnail: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&h=450&fit=crop',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    },
    {
      name: 'Prof. Priya Sharma',
      subject: 'History & Indian Culture',
      experience: '12+ Years Experience',
      photo: 'https://randomuser.me/api/portraits/women/68.jpg',
      videoThumbnail: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&h=450&fit=crop',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    },
    {
      name: 'Dr. Karthik Reddy',
      subject: 'Geography & Environment',
      experience: '10+ Years Experience',
      photo: 'https://randomuser.me/api/portraits/men/54.jpg',
      videoThumbnail: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800&h=450&fit=crop',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    }
  ];

  return (
    <section className={styles.facultySection}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Our Faculty</h2>
        <p className={styles.sectionSubtitle}>Learn from India's Top UPSC Experts</p>
        
        <div className={styles.facultyGrid}>
          {facultyMembers.map((faculty, index) => (
            <div key={index} className={styles.facultyCard}>
              <div className={styles.videoWrapper}>
                <img 
                  src={faculty.videoThumbnail} 
                  alt={`${faculty.name} video`} 
                  className={styles.videoThumbnail}
                />
                <a 
                  href={faculty.videoUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={styles.playButton}
                  aria-label={`Play ${faculty.name}'s video`}
                >
                  <span className={styles.playIcon}>▶</span>
                </a>
              </div>
              
              <div className={styles.facultyInfo}>
                <div className={styles.facultyProfile}>
                  <img 
                    src={faculty.photo} 
                    alt={faculty.name} 
                    className={styles.facultyPhoto} 
                  />
                  <div className={styles.facultyDetails}>
                    <h3 className={styles.facultyName}>{faculty.name}</h3>
                    <p className={styles.facultySubject}>{faculty.subject}</p>
                    <p className={styles.facultyExperience}>{faculty.experience}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

