---
type: property
interface: IEdge
member: Check
returns: FaultEntity
docset: sldworksapi
deprecated: false
since_version: 2004 SP4
categories: [documents, geometry]
readonly: true
---

# IEdge.Check

Gets whether the edge is a valid, and, if not, returns the faults.

## Signature

```csharp
FaultEntity Check {get;}
```

## Return Value

Pointer to IFaultEntity object

## Availability

SOLIDWORKS 2004 SP4, Revision Number 12.4

## Examples

- [Check Edges for Faults (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Check_Edges_for_Faults_Example_CSharp.htm)
- [Check Edges for Faults (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Check_Edges_for_Faults_Example_VBNET.htm)
- [Check Edges for Faults (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Check_Edges_for_Faults_Example_VB.htm)

## See Also

- `IFace2.Check`
- `IBody2.Check3`
