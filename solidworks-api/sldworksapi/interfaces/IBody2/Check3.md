---
type: property
interface: IBody2
member: Check3
returns: FaultEntity
docset: sldworksapi
deprecated: false
since_version: 2004 SP4
categories: [documents, geometry]
readonly: true
---

# IBody2.Check3

Gets whether the body is a valid and returns an IFaultEntity object if any faults exist.

## Signature

```csharp
FaultEntity Check3 {get;}
```

## Return Value

Pointer to IFaultEntity object

## Availability

SOLIDWORKS 2004 SP4, Revision Number 12

## Examples

- [Check Bodies for Faults (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Check_Bodies_for_Faults_Example_VB.htm)
- [Get and Fill Gaps in Body (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Fill_Gaps_in_Body_Example_CSharp.htm)
- [Get and Fill Gaps in Body (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Fill_Gaps_in_Body_Example_VBNET.htm)
- [Get and Fill Gaps in Body (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Fill_Gaps_in_Body_Example_VB.htm)

## See Also

- `IEdge.Check`
- `IFace2.Check`
