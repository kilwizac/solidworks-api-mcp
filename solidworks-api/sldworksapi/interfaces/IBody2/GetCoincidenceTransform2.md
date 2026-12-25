---
type: method
interface: IBody2
member: GetCoincidenceTransform2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2013 SP1
categories: [documents, geometry]
---

# IBody2.GetCoincidenceTransform2

Calculates the transformation matrix, which would make the input body coincident with this body if the transformation matrix is applied.

## Signature

```csharp
System.Boolean GetCoincidenceTransform2(System.Object BodyDispIn, out MathTransform Xform)
```

## Parameters

- `BodyDispIn` (System.Object): Input body
- `Xform` (MathTransform): Pointer to the transformation matrix

## Return Value

True if this body and the input body can coincide by applying the transformation matrix, false if not

## Availability

SOLIDWORKS 2013 SP1, Revision Number 21.1

## Examples

- [Calculate Transformations in Part (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Calculate_Transformations_in_Part_Example_CSharp.htm)
- [Calculate Transformations in Part (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Calculate_Transformations_in_Part_Example_VBNET.htm)
- [Calculate Transformations in Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Calculate_Transformations_in_Part_Example_VB.htm)
