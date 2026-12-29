export const DEMO_ACCOUNTS = [
    {
        role: "Student",
        roleCode: "ROLE_STUDENT",
        email: "student.demo@careerkey.pk",
        password: "CareerKeyDemo123!",
        name: "Ayesha Khan",
        id: "20000000-0000-4000-8000-000000000001",
        destination: "/student-portal",
        description: "Track degree requests, credentials, and career opportunities.",
    },
    {
        role: "University",
        roleCode: "ROLE_UNIVERSITY",
        email: "university.demo@careerkey.pk",
        password: "CareerKeyDemo123!",
        name: "Registrar Demo",
        id: "10000000-0000-4000-8000-000000000001",
        destination: "/university-portal",
        description: "Review student records and forward attestations to HEC.",
    },
    {
        role: "HEC Admin",
        roleCode: "ROLE_HEC",
        email: "hec.demo@careerkey.pk",
        password: "CareerKeyDemo123!",
        name: "HEC Demo Admin",
        id: "40000000-0000-4000-8000-000000000001",
        destination: "/hec-portal",
        description: "Review university approvals and inspect blockchain records.",
    },
    {
        role: "Verifier",
        roleCode: "ROLE_VERIFIER",
        email: "verifier.demo@careerkey.pk",
        password: "CareerKeyDemo123!",
        name: "Employer Demo",
        id: "50000000-0000-4000-8000-000000000001",
        destination: "/verifier-portal",
        description: "Verify a credential using its demo degree ID or QR link.",
    },
];

export const DEMO_UNIVERSITIES = [
    {
        id: "10000000-0000-4000-8000-000000000001",
        name: "University of Mianwali",
        universityName: "University of Mianwali",
        city: "Mianwali",
        hecRecognized: true,
    },
    {
        id: "10000000-0000-4000-8000-000000000002",
        name: "National University of Sciences & Technology",
        universityName: "National University of Sciences & Technology",
        city: "Islamabad",
        hecRecognized: true,
    },
];

export const DEMO_REQUESTS = [
    {
        id: "60000000-0000-4000-8000-000000000001",
        studentId: "20000000-0000-4000-8000-000000000001",
        studentName: "Ayesha Khan",
        name: "Ayesha Khan",
        studentEmail: DEMO_ACCOUNTS[0].email,
        studentCnic: "35202-1234567-8",
        rollNumber: "UOM-CS-21-104",
        rollNo: "UOM-CS-21-104",
        universityId: DEMO_UNIVERSITIES[0].id,
        universityName: DEMO_UNIVERSITIES[0].name,
        degree: "BS Computer Science",
        program: "BS Computer Science",
        passingYear: 2024,
        cgpa: 3.78,
        requestDate: "2025-11-18T10:30:00Z",
        date: "2025-11-18",
        status: "Pending University",
        apiStatus: "PENDING",
        documentStatus: "DOCUMENTS_SUBMITTED",
        feePaid: true,
        paymentData: true,
        remarks: "Transcript and degree copy submitted.",
        ipfsHash: "QmYwAPJzv5CZsnAzt8auVTL9q8g3V7vM8Qm5Z5Q9x9v2",
        transactionHash: "0x9f4c2b8a1d6e3f705a2c9b4d8e1f6073a5c2d9e8b1f4067c3a9d2e5b8f1c6047",
        txHash: "0x9f4c2b8a1d6e3f705a2c9b4d8e1f6073a5c2d9e8b1f4067c3a9d2e5b8f1c6047",
        blockNumber: "5729418",
        networkName: "Sepolia Testnet",
        digitalDegreeId: "CK-DEMO-2024-104",
        qrCodeUrl: "/verifier-portal?degreeRequestId=60000000-0000-4000-8000-000000000001",
    },
    {
        id: "60000000-0000-4000-8000-000000000002",
        studentId: "20000000-0000-4000-8000-000000000001",
        studentName: "Ayesha Khan",
        name: "Ayesha Khan",
        studentEmail: DEMO_ACCOUNTS[0].email,
        studentCnic: "35202-1234567-8",
        rollNumber: "UOM-SE-20-026",
        rollNo: "UOM-SE-20-026",
        universityId: DEMO_UNIVERSITIES[0].id,
        universityName: DEMO_UNIVERSITIES[0].name,
        degree: "BS Software Engineering",
        program: "BS Software Engineering",
        passingYear: 2023,
        cgpa: 3.61,
        requestDate: "2025-11-15T08:15:00Z",
        date: "2025-11-15",
        status: "Verified",
        apiStatus: "VERIFIED_BY_HEC",
        documentStatus: "BLOCKCHAIN_ANCHORED",
        feePaid: true,
        paymentData: true,
        remarks: "Verified and recorded on Sepolia test network.",
        ipfsHash: "QmTzQ1Nj2fF7wM4D3s9nV8kL6bC5aP1xY7uR2eH4gK9m",
        transactionHash: "0x8f2a5594908d7259c4a9188bf97cc478d9a2c64f3e5b7a018b4d2f6a0c9e7351",
        txHash: "0x8f2a5594908d7259c4a9188bf97cc478d9a2c64f3e5b7a018b4d2f6a0c9e7351",
        blockNumber: "5731026",
        networkName: "Sepolia Testnet",
        blockchainTransaction: {
            transactionHash: "0x8f2a5594908d7259c4a9188bf97cc478d9a2c64f3e5b7a018b4d2f6a0c9e7351",
            status: "CONFIRMED",
            blockNumber: "5731026",
        },
        digitalDegreeId: "CK-DEMO-2023-026",
        qrCodeUrl: "/verifier-portal?degreeRequestId=60000000-0000-4000-8000-000000000002",
    },
    {
        id: "60000000-0000-4000-8000-000000000003",
        studentId: "20000000-0000-4000-8000-000000000003",
        studentName: "Nayyab Gull",
        name: "Nayyab Gull",
        studentEmail: "nayyab.demo@careerkey.pk",
        studentCnic: "35202-9876543-1",
        rollNumber: "UOM-IT-21-208",
        rollNo: "UOM-IT-21-208",
        universityId: DEMO_UNIVERSITIES[0].id,
        universityName: DEMO_UNIVERSITIES[0].name,
        degree: "BS Information Technology",
        program: "BS Information Technology",
        passingYear: 2024,
        cgpa: 3.92,
        requestDate: "2025-11-20T11:45:00Z",
        date: "2025-11-20",
        status: "Pending HEC",
        apiStatus: "VERIFIED_BY_UNIVERSITY",
        documentStatus: "UNIVERSITY_VERIFIED",
        feePaid: true,
        paymentData: true,
        remarks: "University verified the submitted academic record.",
        ipfsHash: "QmN5p3X6w8A2v9L4c7R1f0T5mK8bD2jH6sY3uE9gC4q",
        transactionHash: "",
        txHash: "",
        blockNumber: "",
        digitalDegreeId: "CK-DEMO-2024-208",
        qrCodeUrl: "/verifier-portal?degreeRequestId=60000000-0000-4000-8000-000000000003",
    },
];

const demoStorageKey = (key) => `careerkey_demo_${key}`;

export const getPortalStorageItem = (key) => {
    const storageKey = sessionStorage.getItem("demoMode") === "true"
        ? demoStorageKey(key)
        : key;
    return localStorage.getItem(storageKey);
};

export const setPortalStorageItem = (key, value) => {
    const storageKey = sessionStorage.getItem("demoMode") === "true"
        ? demoStorageKey(key)
        : key;
    localStorage.setItem(storageKey, value);
};

export const initializeDemoData = () => {
    const storedRequests = localStorage.getItem(demoStorageKey("attestationRequests"));
    if (!storedRequests) {
        localStorage.setItem(
            demoStorageKey("attestationRequests"),
            JSON.stringify(DEMO_REQUESTS),
        );
    } else {
        const requests = JSON.parse(storedRequests);
        const normalized = requests.map((request) => ({
            ...request,
            name: request.name || request.studentName,
        }));
        localStorage.setItem(demoStorageKey("attestationRequests"), JSON.stringify(normalized));
    }

    if (!localStorage.getItem(demoStorageKey("universityStudents"))) {
        localStorage.setItem(
            demoStorageKey("universityStudents"),
            JSON.stringify([
                { rollNo: "UOM-CS-21-104", name: "Ayesha Khan", department: "Computer Science", batch: "2021", status: "Active" },
                { rollNo: "UOM-SE-20-026", name: "Muhammad Saqib", department: "Software Engineering", batch: "2020", status: "Graduated" },
                { rollNo: "UOM-IT-21-208", name: "Nayyab Gull", department: "Information Technology", batch: "2021", status: "Active" },
            ]),
        );
    }
};

export const findDemoAccount = (email, password) =>
    DEMO_ACCOUNTS.find((account) =>
        account.email.toLowerCase() === email.trim().toLowerCase()
        && account.password === password,
    );

export const demoUserForRole = (roleCode) => {
    const account = DEMO_ACCOUNTS.find((item) => item.roleCode === roleCode);
    if (!account) throw new Error(`Unknown demo portal role: ${roleCode}`);
    return {
        id: account.id,
        name: account.name,
        email: account.email,
        roles: [account.roleCode],
        enabled: true,
        demo: true,
    };
};
