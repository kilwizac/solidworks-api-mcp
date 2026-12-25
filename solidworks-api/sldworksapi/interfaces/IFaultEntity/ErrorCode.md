---
type: property
interface: IFaultEntity
member: ErrorCode
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP4
categories: [documents]
readonly: true
---

# IFaultEntity.ErrorCode

Gets the error for the fault for the specified entity.

## Signature

```csharp
System.Int32 ErrorCode(System.Int32 Index) {get;}
```

## Parameters

- `Index` (System.Int32): 0-based index number indicating the entity with the fault

## Return Value

Error as defined by swFaultEntityErrorCode_e; -1 indicates an unknown error

## Remarks

To determine the value for index, call IFaultEntity::Count before calling this property. Call IFaultEntity::Entity2 to get the entity.

## Availability

SOLIDWORKS 2004 SP4, Revision Number 12.4

## Examples

- [Check Bodies for Faults (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Check_Bodies_for_Faults_Example_VB.htm)
- [Check Faces for Faults (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Check_Faces_for_Faults_Example_VB.htm)
- [Check Edges for Faults (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Check_Edges_for_Faults_Example_CSharp.htm)
- [Check Edges for Faults (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Check_Edges_for_Faults_Example_VBNET.htm)
- [Check Edges for Faults (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Check_Edges_for_Faults_Example_VB.htm)
