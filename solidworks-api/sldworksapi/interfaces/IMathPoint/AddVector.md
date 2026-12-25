---
type: method
interface: IMathPoint
member: AddVector
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IMathPoint.AddVector

Translates a math point by a math vector to create a new math point.

## Signature

```csharp
System.Object AddVector(System.Object VectorObjIn)
```

## Parameters

- `VectorObjIn` (System.Object): Math vector by which to translate this math point

## Return Value

Newly created translated math point or NULL if the operation fails

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Locate Apex of Conical Face (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Locate_Apex_of_Conical_Face_Example_VB.htm)

## See Also

- `IMathPoint.IAddVector`
- `IMathPoint.SubtractVector`
- `IMathPoint.ISubtractVector`
