import Image from 'next/image';
import styles from './Courses.module.css';

export default function Courses() {
  const courses = [
    {
      title: 'Prelims Foundation',
      description: 'Loremque enim ut laborete nisl ipsum',
      icon: 'https://cdn-icons-png.flaticon.com/512/3050/3050318.png'
    },
    {
      title: 'Mains Integrated',
      description: 'Loremque enim ut laborete nisl ipsum',
      icon: 'https://cdn-icons-png.flaticon.com/512/3976/3976625.png'
    },
    {
      title: 'Interview Guidance',
      description: 'Loremque enim ut laborete nisl ipsum',
      icon: 'https://cdn-icons-png.flaticon.com/512/2706/2706962.png'
    },
    {
      title: 'Current Affairs',
      description: 'Loremque enim ut laborete nisl ipsum',
      icon: 'https://cdn-icons-png.flaticon.com/512/3043/3043994.png'
    },
    {
      title: 'Test Series',
      description: 'Loremque enim ut laborete nisl ipsum',
      icon: 'https://cdn-icons-png.flaticon.com/512/2666/2666505.png'
    },
    {
      title: 'Optional Subjects',
      description: 'Loremque enim ut laborete nisl ipsum',
      icon: 'https://cdn-icons-png.flaticon.com/512/4436/4436481.png'
    }
  ];

  return (
    <section className={styles.coursesSection}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Our Courses</h2>
        <div className={styles.coursesGrid}>
          {courses.map((course, index) => (
            <div key={index} className={styles.courseCard}>
              <div className={styles.courseIcon}>
                <Image src={course.icon} alt={course.title} width={80} height={80} />
              </div>
              <h3 className={styles.courseTitle}>{course.title}</h3>
              <p className={styles.courseDescription}>{course.description}</p>
              <button className={styles.courseBtn}>Explore Course</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
