---
type: property
interface: IFaultEntity
member: Count
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP4
categories: [documents]
readonly: true
---

# IFaultEntity.Count

Gets the number of faults that the entity has.

## Signature

```csharp
System.Int32 Count {get;}
```

## Return Value

Number of faults

## Remarks

The return value has a 0-based index.

Call this property before calling IFaultEntity::Entity2 and IFaultEntity::ErrorCode.

## Availability

SOLIDWORKS 2004 SP4, Revision Number 12.4

## Examples

- [Check Edges for Faults (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Check_Edges_for_Faults_Example_VB.htm)
- [Check Faces for Faults (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Check_Faces_for_Faults_Example_VB.htm)
- [Get and Fill Gaps in Body (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Fill_Gaps_in_Body_Example_CSharp.htm)
- [Get and Fill Gaps in Body (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Fill_Gaps_in_Body_Example_VBNET.htm)
- [Get and Fill Gaps in Body (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Fill_Gaps_in_Body_Example_VB.htm)
