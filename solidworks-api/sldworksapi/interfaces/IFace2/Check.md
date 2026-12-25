---
type: property
interface: IFace2
member: Check
returns: FaultEntity
docset: sldworksapi
deprecated: false
since_version: 2004 SP4
categories: [documents, geometry]
readonly: true
---

# IFace2.Check

Checks whether the face is a valid, and, if not, returns the faults.

## Signature

```csharp
FaultEntity Check {get;}
```

## Return Value

Pointer to IFaultEntity object

## Availability

SOLIDWORKS 2004 SP4, Revision Number 12.4

## Examples

- [Check Faces for Faults (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Check_Faces_for_Faults_Example_VB.htm)

## See Also

- `IEdge.Check`
- `IBody2.Check3`
