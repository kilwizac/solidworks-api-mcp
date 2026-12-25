---
type: property
interface: IFaceHatch
member: Face
returns: Face2
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [drawings, geometry]
readonly: false
---

# IFaceHatch.Face

Gets the face that is associated with the hatch.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
Face2 Face {get; set;}
```

## Return Value

Pointer to the face associated with the hatch

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Get Hatching Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Hatching_Data_Example_VB.htm)
