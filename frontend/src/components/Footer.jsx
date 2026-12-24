const STUDENT_NAME = 'Ankit Vishwakarma';
const ROLL_NUMBER = '2500320100208';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-title">
          Campus Facility Complaint Management System &copy; {currentYear}
        </p>
        <p className="footer-student">
          Submitted by: <strong>{STUDENT_NAME}</strong> | Roll No:{' '}
          <strong>{ROLL_NUMBER}</strong>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
