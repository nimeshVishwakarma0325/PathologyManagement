export interface PathologyTest { id: number; testName: string; testCode: string; sampleType: string; normalRange: string; price: number; }
export interface TestOrder { id: number; orderNumber: string; patientName: string; phone: string; testId: number; testName: string; orderDate: string; status: 'PENDING' | 'COMPLETED'; }
export interface TestResult { orderId: number; orderNumber: string; patientName: string; testName: string; resultValue: string; technicianNotes: string | null; completedAt: string; }
