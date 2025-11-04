export interface Message {
	BAID:string;
	BAName: string
	From: string
	To: string
	TotalMessenge: number
    TotalNumMessMiss: number
    MissRate: number
	FullName:string
	Name:string
	LastRun:string
	MessageType:string
	IsValid:boolean
}