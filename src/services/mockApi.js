import { DEMO_REQUESTS, DEMO_UNIVERSITIES, getPortalStorageItem, setPortalStorageItem } from "../data/demoData";

const readRequests = () => {
    const stored = getPortalStorageItem("attestationRequests");
    return stored ? JSON.parse(stored) : DEMO_REQUESTS;
};

const writeRequests = (requests) => {
    setPortalStorageItem("attestationRequests", JSON.stringify(requests));
};

const toApiRequest = (request) => ({
    ...request,
    status: request.apiStatus || request.status,
});

const paged = (requests) => ({
    success: true,
    data: { content: requests.map(toApiRequest), totalElements: requests.length, totalPages: 1, number: 0 },
    content: requests.map(toApiRequest),
});

const setRequest = (id, updates) => {
    const requests = readRequests();
    const next = requests.map((request) => {
        if (request.id !== id) return request;
        const updated = { ...request, ...updates };
        if (updates.apiStatus === "VERIFIED_BY_UNIVERSITY") updated.status = "Pending HEC";
        if (updates.apiStatus === "VERIFIED_BY_HEC" || updates.apiStatus === "COMPLETED") updated.status = "Verified";
        if (updates.apiStatus?.startsWith("REJECTED")) updated.status = "Rejected";
        if (updates.apiStatus === "COMPLETED") {
            updated.blockchainTransaction = {
                transactionHash: updates.transactionHash || updates.txHash,
                status: "CONFIRMED",
                blockNumber: updates.blockNumber,
            };
        }
        return updated;
    });
    writeRequests(next);
    return next.find((request) => request.id === id);
};

const verificationData = (request) => ({
    studentName: request.studentName,
    studentCnic: request.studentCnic,
    universityName: request.universityName,
    program: request.program,
    rollNumber: request.rollNumber,
    passingYear: request.passingYear,
    cgpa: request.cgpa,
    requestDate: request.requestDate,
    transactionHash: request.transactionHash || request.txHash,
    blockNumber: request.blockNumber || "Sepolia test network",
    networkName: request.networkName || "Sepolia Testnet",
    ipfsHash: request.ipfsHash,
});

const getRequestsByPath = (path) => {
    const requests = readRequests();
    const universityMatch = path.match(/\/degree-requests\/university\/([^/]+)(?:\/status\/([^/]+))?/);
    if (universityMatch) {
        const [, universityId, status] = universityMatch;
        return requests.filter((request) =>
            request.universityId === universityId
            && (!status || request.apiStatus === status),
        );
    }

    const studentMatch = path.match(/\/degree-requests\/student\/([^/]+)(?:\/status\/([^/]+))?/);
    if (studentMatch) {
        const [, studentId, status] = studentMatch;
        return requests.filter((request) =>
            request.studentId === studentId
            && (!status || request.apiStatus === status),
        );
    }

    const statusMatch = path.match(/\/degree-requests\/status\/([^/]+)/);
    if (statusMatch) {
        return requests.filter((request) => request.apiStatus === statusMatch[1]);
    }

    return requests;
};

const mockResponse = (config, data, status = 200) => ({
    data,
    status,
    statusText: status === 200 ? "OK" : "Created",
    headers: {},
    config,
    request: null,
});

export const demoApiAdapter = async (config) => {
    const method = (config.method || "get").toLowerCase();
    const path = config.url || "";

    if (method === "get" && path === "/hec/universities") {
        return mockResponse(config, { success: true, data: DEMO_UNIVERSITIES });
    }

    const studentDashboardMatch = path.match(/\/student\/([^/]+)\/dashboard$/);
    if (method === "get" && studentDashboardMatch) {
        const studentRequests = readRequests().filter((request) => request.studentId === studentDashboardMatch[1]);
        return mockResponse(config, {
            totalDocuments: studentRequests.length,
            verifiedDocuments: studentRequests.filter((request) =>
                request.apiStatus === "VERIFIED_BY_HEC" || request.apiStatus === "COMPLETED",
            ).length,
            pendingDocuments: studentRequests.filter((request) =>
                !request.apiStatus?.startsWith("REJECTED")
                && request.apiStatus !== "VERIFIED_BY_HEC"
                && request.apiStatus !== "COMPLETED",
            ).length,
            jobMatches: 12,
        });
    }

    if (method === "get" && /\/hec\/[^/]+\/dashboard$/.test(path)) {
        return mockResponse(config, {
            pendingRequests: 1,
            verifiedRequests: 1,
            rejectedRequests: 0,
            blockchainAttestations: 1,
        });
    }

    if (method === "get" && /\/[^/]+\/dashboard$/.test(path)) {
        return mockResponse(config, {
            totalStudents: 1284,
            pendingRequests: 1,
            forwardedRequests: 2,
            rejectedRequests: 0,
        });
    }

    if (method === "get" && path.startsWith("/degree-requests/")) {
        return mockResponse(config, paged(getRequestsByPath(path)));
    }

    if (method === "get" && path === "/student/jobs/fetch") {
        return mockResponse(config, {
            jobs: [
                { title: "Frontend Engineer", company: "Northstar Digital", location: "Islamabad · Hybrid", type: "Full-time", salary: "PKR 180k–240k", description: "Build accessible React experiences for public-sector services." },
                { title: "Graduate Software Engineer", company: "Civic Labs", location: "Remote · Pakistan", type: "Entry level", salary: "PKR 120k–160k", description: "Join a product team working on trusted digital identity and credentials." },
                { title: "UI Engineer", company: "Meridian Systems", location: "Lahore · On-site", type: "Full-time", salary: "PKR 150k–210k", description: "Create responsive interfaces for education and verification products." },
            ],
        });
    }

    if (method === "post" && path === "/degree-requests") {
        const requests = readRequests();
        let formValues = {};
        const formData = config.data;
        if (formData instanceof FormData) {
            const data = formData.get("data");
            if (data && typeof data.text === "function") {
                formValues = JSON.parse(await data.text());
            }
        }
        const request = {
            ...DEMO_REQUESTS[0],
            ...formValues,
            id: `60000000-0000-4000-8000-${String(Date.now()).slice(-12).padStart(12, "0")}`,
            studentId: "20000000-0000-4000-8000-000000000001",
            studentName: "Ayesha Khan",
            name: "Ayesha Khan",
            studentEmail: "student.demo@careerkey.pk",
            rollNo: formValues.rollNumber || DEMO_REQUESTS[0].rollNo,
            requestDate: new Date().toISOString(),
            date: new Date().toISOString().slice(0, 10),
            status: "Pending University",
            apiStatus: "PENDING",
            documentStatus: "DOCUMENTS_SUBMITTED",
            transactionHash: "",
            txHash: "",
        };
        writeRequests([request, ...requests]);
        return mockResponse(config, { success: true, data: request }, 201);
    }

    const verifyPath = path.match(/\/verifier\/degree-requests\/([^/]+)\/verify$/);
    if (method === "post" && verifyPath) {
        const request = readRequests().find((item) =>
            item.id === verifyPath[1] || item.digitalDegreeId === verifyPath[1],
        );
        if (!request) {
            return mockResponse(config, { success: false, message: "No demo credential matches that ID." }, 200);
        }
        return mockResponse(config, {
            success: true,
            message: "Credential verified against the CareerKey demo record.",
            data: verificationData(request),
        });
    }

    const action = path.match(/\/degree-requests\/([^/]+)\/(verify\/university\/[^/]+|reject\/university\/[^/]+|verify\/hec)$/);
    if (method === "post" && action) {
        const apiStatus = action[2].startsWith("verify/university")
            ? "VERIFIED_BY_UNIVERSITY"
            : action[2].startsWith("reject/university")
                ? "REJECTED_BY_UNIVERSITY"
                : "VERIFIED_BY_HEC";
        const request = setRequest(action[1], {
            apiStatus,
            documentStatus: apiStatus === "VERIFIED_BY_HEC" ? "HEC_VERIFIED" : "UNIVERSITY_VERIFIED",
            remarks: apiStatus.startsWith("REJECTED") ? "Demo record rejected for review." : "Demo record reviewed successfully.",
        });
        return mockResponse(config, { success: true, data: toApiRequest(request) });
    }

    const hecAction = path.match(/\/hec\/attestation\/(?:degree-requests\/([^/]+)\/(stamp|qr-stamp|store-result)|upload\/([^/]+))/);
    if (method === "post" && hecAction) {
        const id = hecAction[1] || hecAction[3];
        const operation = hecAction[2] || "upload";
        const updates = operation === "stamp"
            ? { documentStatus: "HEC_STAMPED" }
            : operation === "upload"
                ? { documentStatus: "IPFS_UPLOADED", ipfsHash: "QmDemo8uY3Gk2dP7nV5mR1xA9sF4cL6qW0bE2hJ8tK3z", }
                : operation === "qr-stamp"
                    ? { documentStatus: "QR_GENERATED" }
                    : {
                        documentStatus: "BLOCKCHAIN_ANCHORED",
                        apiStatus: "COMPLETED",
                        status: "Verified",
                        transactionHash: "0x92b7f4a8d1c06e3a5b9f70d24c8e136a7f4b2d91c6e8a0537d4a9b1c2f6e805",
                        txHash: "0x92b7f4a8d1c06e3a5b9f70d24c8e136a7f4b2d91c6e8a0537d4a9b1c2f6e805",
                        blockNumber: "5732841",
                        networkName: "Sepolia Testnet",
                    };
        const request = setRequest(id, updates);
        return mockResponse(config, {
            success: true,
            data: toApiRequest(request),
            ipfsHash: request?.ipfsHash,
            transactionHash: request?.transactionHash,
        });
    }

    if (method === "post" && path.startsWith("/auth/")) {
        return mockResponse(config, { success: true, message: "Demo action completed." });
    }

    throw new Error(`No demo response is defined for ${method.toUpperCase()} ${path}`);
};
