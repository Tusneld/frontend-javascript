// Define Student interface
interface Student {
    firstName: string;
    lastName: string;
    age: number;
    location: string;
}

// Create two students
const student1: Student = {
    firstName: "Tusnelde",
    lastName: "Endjala",
    age: 20,
    location: "Endjala"
};

const student2: Student = {
    firstName: "Jane",
    lastName: "Smith",
    age: 22,
    location: "Swakopmund"
};

// Create students list array
const studentsList: Student[] = [student1, student2];

// Function to render table
function renderTable(): void {
    const table = document.createElement('table');
    const headerRow = document.createElement('tr');
    
    // Create table headers
    const firstNameHeader = document.createElement('th');
    firstNameHeader.textContent = 'First Name';
    headerRow.appendChild(firstNameHeader);
    
    const locationHeader = document.createElement('th');
    locationHeader.textContent = 'Location';
    headerRow.appendChild(locationHeader);
    
    table.appendChild(headerRow);
    
    // Create rows for each student
    studentsList.forEach((student: Student) => {
        const row = document.createElement('tr');
        
        const firstNameCell = document.createElement('td');
        firstNameCell.textContent = student.firstName;
        row.appendChild(firstNameCell);
        
        const locationCell = document.createElement('td');
        locationCell.textContent = student.location;
        row.appendChild(locationCell);
        
        table.appendChild(row);
    });
    
    document.body.appendChild(table);
}

// Render table when DOM is loaded
document.addEventListener('DOMContentLoaded', renderTable);